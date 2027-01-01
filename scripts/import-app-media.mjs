/**
 * One-off importer for the media that ships inside the author's four patient
 * apps (`_sources/`, git-ignored). It is kept in the repo so the import can be
 * re-run and audited, not because it runs in the build.
 *
 *   node scripts/import-app-media.mjs [slug]   (one article's files only)
 *
 * Images  → WebP, long edge capped at 1200 px, into src/assets/conditions/<slug>/
 *           so astro:assets can still emit responsive widths from them.
 * Videos  → deduplicated by content hash and copied verbatim into
 *           public/media/<slug>/. They are never transcoded here: no ffmpeg in
 *           the toolchain, and re-encoding without checking each frame would
 *           risk exactly the anatomical drift the app's own video-prompts.md
 *           warns about.
 *
 * Six of the twenty-two video files are byte-identical across the frozen
 * shoulder and rotator cuff apps, so the hash map below keeps one copy and
 * points both articles at it.
 */
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, copyFile, rm, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const SRC = '_sources';
const IMG_OUT = 'src/assets/conditions';
const VID_OUT = 'public/media';
const MAX_EDGE = 1200;

/**
 * [source path, destination slug, destination basename]
 *
 * Re-run on 2026-09-23 against the apps as they stood that day. The author had
 * re-cut most of the media since the first import (2026-09-08): new stills for
 * every frozen shoulder topic, a clip for every frozen shoulder exercise, a
 * full ACL set, re-encoded rotator cuff clips a seventh of the size, and new
 * osteoporosis clips. Every file below was looked at — the stills on a contact
 * sheet, the clips as five frames each — and matched to the sentence it sits
 * beside before it was listed. What was left out, and why, is in
 * docs/IMAGE-SOURCES.md.
 */
const images = [
  // frozen-shoulder — exercise and self-care stills; also the posters of the
  // exercise cards that now carry the clip too
  ['Frozen-shoulder-care/media/fs-01-pendulum.jpg', 'frozen-shoulder', 'pendulum'],
  ['Frozen-shoulder-care/media/fs-03-assisted-external-rotation.jpg', 'frozen-shoulder', 'assisted-external-rotation'],
  ['Frozen-shoulder-care/media/fs-06-stick-assisted-elevation.jpg', 'frozen-shoulder', 'stick-assisted-elevation'],
  ['Frozen-shoulder-care/media/fs-07-external-rotation-stretch.jpg', 'frozen-shoulder', 'external-rotation-stretch'],
  ['Frozen-shoulder-care/media/fs-09-towel-internal-rotation.jpg', 'frozen-shoulder', 'towel-internal-rotation'],
  ['Frozen-shoulder-care/media/fs-10-band-external-rotation.jpg', 'frozen-shoulder', 'band-external-rotation'],
  ['Frozen-shoulder-care/media/fs-11-band-internal-rotation.jpg', 'frozen-shoulder', 'band-internal-rotation'],
  ['Frozen-shoulder-care/media/fs-12-band-row.jpg', 'frozen-shoulder', 'band-row'],
  ['Frozen-shoulder-care/media/fs-13-light-forward-raise.jpg', 'frozen-shoulder', 'light-forward-raise'],
  ['Frozen-shoulder-care/media/fs-14-loaded-carry.jpg', 'frozen-shoulder', 'loaded-carry'],

  // rotator-cuff-tear
  ['Postoperative-care-RC/images/p2_1.jpg', 'rotator-cuff-tear', 'stick-assisted-elevation'],

  // acl-injury — the practical care sections, one picture per instruction it
  // shows. blood_clots.jpg (a cushion under the knee) and brace.jpg (hands on
  // the hinge beside "do not change the settings yourself") are left out.
  ['Postoperative-care-ACLR/images/driving_activity.jpg', 'acl-injury', 'desk-work'],
  ['Postoperative-care-ACLR/images/smoking_nicotine.jpg', 'acl-injury', 'no-smoking'],

  // osteoporosis — exercise demonstrations
  ['Osteoporosis-care/media/exercises/sit_to_stand_hold.jpg', 'osteoporosis', 'sit-to-stand-hold'],
  ['Osteoporosis-care/media/exercises/standing_marching.jpg', 'osteoporosis', 'standing-marching'],
  ['Osteoporosis-care/media/exercises/weight_shifts.jpg', 'osteoporosis', 'weight-shifts'],
  ['Osteoporosis-care/media/exercises/tandem_stand.jpg', 'osteoporosis', 'tandem-stand'],
  ['Osteoporosis-care/media/exercises/heel_raises.jpg', 'osteoporosis', 'heel-raises'],
  ['Osteoporosis-care/media/exercises/wall_pushups.jpg', 'osteoporosis', 'wall-pushups'],
  ['Osteoporosis-care/media/exercises/hip_hinge.jpg', 'osteoporosis', 'hip-hinge'],
  ['Osteoporosis-care/media/exercises/chin_tuck.jpg', 'osteoporosis', 'chin-tuck'],
  ['Osteoporosis-care/media/exercises/scapular_squeeze.jpg', 'osteoporosis', 'scapular-squeeze'],
  ['Osteoporosis-care/media/exercises/safe_pickup.jpg', 'osteoporosis', 'safe-pickup'],
  // shown on the balance and fall prevention page
  ['Osteoporosis-care/media/exercises/sit_to_stand.jpg', 'osteoporosis', 'sit-to-stand'],
  ['Osteoporosis-care/media/exercises/single_leg_stand_chair.jpg', 'osteoporosis', 'single-leg-stand-chair'],
  ['Osteoporosis-care/media/exercises/step_ups.jpg', 'osteoporosis', 'step-ups'],
  ['Osteoporosis-care/media/exercises/hip_abduction.jpg', 'osteoporosis', 'hip-abduction'],
  ['Osteoporosis-care/media/exercises/tandem_walk.jpg', 'osteoporosis', 'tandem-walk'],
  ['Osteoporosis-care/media/exercises/backward_walk.jpg', 'osteoporosis', 'backward-walk'],
  ['Osteoporosis-care/media/exercises/seated_row_band.jpg', 'osteoporosis', 'seated-row-band'],
  // osteoporosis — food, home safety and self-tests
  ['Osteoporosis-care/media/selfcare/food_calcium.jpg', 'osteoporosis', 'food-calcium'],
  ['Osteoporosis-care/media/selfcare/food_vitamin_d.jpg', 'osteoporosis', 'food-vitamin-d'],
  ['Osteoporosis-care/media/selfcare/safety_bedroom.jpg', 'osteoporosis', 'safety-bedroom'],
  ['Osteoporosis-care/media/selfcare/safety_bathroom.jpg', 'osteoporosis', 'safety-bathroom'],
  ['Osteoporosis-care/media/selfcare/safety_stairs.jpg', 'osteoporosis', 'safety-stairs'],
  ['Osteoporosis-care/media/selfcare/safety_kitchen.jpg', 'osteoporosis', 'safety-kitchen'],
  ['Osteoporosis-care/media/selfcare/safety_outdoors.jpg', 'osteoporosis', 'safety-outdoors'],
  ['Osteoporosis-care/media/selfcare/test_chair_stand.jpg', 'osteoporosis', 'test-chair-stand'],
  ['Osteoporosis-care/media/selfcare/test_tug.jpg', 'osteoporosis', 'test-tug'],
  // osteoporosis — how each medicine in the article's table is given. The
  // unbranded scenes only: media/meds/ is brand-name boxes with printed doses
  // and stays out. Placed on the author's instruction of 2026-09-24.
  ['Osteoporosis-care/media/selfcare/med_oral_bisphosphonate.jpg', 'osteoporosis', 'med-oral-bisphosphonate'],
  ['Osteoporosis-care/media/selfcare/med_zoledronate.jpg', 'osteoporosis', 'med-zoledronate'],
  ['Osteoporosis-care/media/selfcare/med_denosumab.jpg', 'osteoporosis', 'med-denosumab'],
  ['Osteoporosis-care/media/selfcare/med_teriparatide.jpg', 'osteoporosis', 'med-teriparatide'],
  ['Osteoporosis-care/media/selfcare/med_romosozumab.jpg', 'osteoporosis', 'med-romosozumab'],
];

/**
 * [source path, destination slug, destination basename, poster still or null]
 *
 * A poster still is the app's own photograph of the same scene, written as
 * `<name>.poster.webp` so `<Video>` opens onto it. Clips without one get a
 * frame cut from themselves by scripts/make-video-posters.mjs. A clip that
 * replaces an older file loses its old poster here, so that script cuts a
 * fresh one rather than keeping a frame from the previous clip.
 */
const videos = [
  // frozen-shoulder: the ten clips the article already used, re-cut, and one
  // for every exercise card that had only a still
  ['Frozen-shoulder-care/media/fs-01-pendulum.mp4', 'frozen-shoulder', 'pendulum', null],
  ['Frozen-shoulder-care/media/fs-02-finger-walk.mp4', 'frozen-shoulder', 'finger-walk', 'Frozen-shoulder-care/media/fs-02-finger-walk.jpg'],
  ['Frozen-shoulder-care/media/fs-03-assisted-external-rotation.mp4', 'frozen-shoulder', 'assisted-external-rotation', null],
  ['Frozen-shoulder-care/media/fs-04-scapular-setting.mp4', 'frozen-shoulder', 'scapular-setting', 'Frozen-shoulder-care/media/fs-04-scapular-setting.jpg'],
  // The wall-slide poster is cut from the clip, by make-video-posters.mjs.
  ['Frozen-shoulder-care/media/fs-05-wall-slide.mp4', 'frozen-shoulder', 'wall-slide', null],
  ['Frozen-shoulder-care/media/fs-06-stick-assisted-elevation.mp4', 'frozen-shoulder', 'stick-assisted-elevation', null],
  ['Frozen-shoulder-care/media/fs-07-external-rotation-stretch.mp4', 'frozen-shoulder', 'external-rotation-stretch', null],
  ['Frozen-shoulder-care/media/fs-08-cross-body-stretch.mp4', 'frozen-shoulder', 'cross-body-stretch', 'Frozen-shoulder-care/media/fs-08-cross-body-stretch.jpg'],
  ['Frozen-shoulder-care/media/fs-09-towel-internal-rotation.mp4', 'frozen-shoulder', 'towel-internal-rotation', null],
  ['Frozen-shoulder-care/media/fs-10-band-external-rotation.mp4', 'frozen-shoulder', 'band-external-rotation', null],
  ['Frozen-shoulder-care/media/fs-11-band-internal-rotation.mp4', 'frozen-shoulder', 'band-internal-rotation', null],
  ['Frozen-shoulder-care/media/fs-12-band-row.mp4', 'frozen-shoulder', 'band-row', null],
  ['Frozen-shoulder-care/media/fs-13-light-forward-raise.mp4', 'frozen-shoulder', 'light-forward-raise', null],
  ['Frozen-shoulder-care/media/fs-14-loaded-carry.mp4', 'frozen-shoulder', 'loaded-carry', null],
  ['Frozen-shoulder-care/media/fs-sleep-01-back-supported.mp4', 'frozen-shoulder', 'sleep-back-supported', 'Frozen-shoulder-care/media/fs-sleep-01-back-supported.jpg'],
  ['Frozen-shoulder-care/media/fs-sleep-02-side-lying-pillow.mp4', 'frozen-shoulder', 'sleep-side-lying', 'Frozen-shoulder-care/media/fs-sleep-02-side-lying-pillow.jpg'],
  ['Frozen-shoulder-care/media/fs-sleep-03-propped-upright.mp4', 'frozen-shoulder', 'sleep-propped-upright', 'Frozen-shoulder-care/media/fs-sleep-03-propped-upright.jpg'],
  ['Frozen-shoulder-care/media/fs-sleep-04-night-waking-mobility.mp4', 'frozen-shoulder', 'sleep-night-waking', 'Frozen-shoulder-care/media/fs-sleep-04-night-waking-mobility.jpg'],
  ['Frozen-shoulder-care/media/fs-selfcare-01-ice-or-heat.mp4', 'frozen-shoulder', 'ice-or-heat', 'Frozen-shoulder-care/media/fs-selfcare-01-ice-or-heat.jpg'],
  ['Frozen-shoulder-care/media/fs-selfcare-03-getting-dressed.mp4', 'frozen-shoulder', 'getting-dressed', 'Frozen-shoulder-care/media/fs-selfcare-03-getting-dressed.jpg'],
  ['Frozen-shoulder-care/media/fs-selfcare-04-showering.mp4', 'frozen-shoulder', 'showering', 'Frozen-shoulder-care/media/fs-selfcare-04-showering.jpg'],

  // rotator-cuff-tear — the photographic set of 2027-01-01: ten-second clips of
  // one man, each opening onto the app's own still. `dressing` is the shirt
  // clip; the app's `pre_3` now shows shirts being set out before surgery.
  ['Postoperative-care-RC/videos/p1_1.mp4', 'rotator-cuff-tear', 'pendulum', 'Postoperative-care-RC/images/p1_1.jpg'],
  ['Postoperative-care-RC/videos/p1_2.mp4', 'rotator-cuff-tear', 'wrist-and-elbow', 'Postoperative-care-RC/images/p1_2.jpg'],
  ['Postoperative-care-RC/videos/p1_3.mp4', 'rotator-cuff-tear', 'grip-pump', 'Postoperative-care-RC/images/p1_3.jpg'],
  ['Postoperative-care-RC/videos/p1_4.mp4', 'rotator-cuff-tear', 'passive-forward-elevation', 'Postoperative-care-RC/images/p1_4.jpg'],
  ['Postoperative-care-RC/videos/p2_1.mp4', 'rotator-cuff-tear', 'stick-assisted-elevation', null],
  ['Postoperative-care-RC/videos/p2_2.mp4', 'rotator-cuff-tear', 'wall-crawl', 'Postoperative-care-RC/images/p2_2.jpg'],
  ['Postoperative-care-RC/videos/p2_3.mp4', 'rotator-cuff-tear', 'supine-arm-raise', 'Postoperative-care-RC/images/p2_3.jpg'],
  ['Postoperative-care-RC/videos/p2_4.mp4', 'rotator-cuff-tear', 'scapular-squeeze', 'Postoperative-care-RC/images/p2_4.jpg'],
  ['Postoperative-care-RC/videos/sling_wear.mp4', 'rotator-cuff-tear', 'sling-wear', 'Postoperative-care-RC/images/sling_wear.jpg'],
  ['Postoperative-care-RC/videos/pain_swelling.mp4', 'rotator-cuff-tear', 'ice', 'Postoperative-care-RC/images/pain_swelling.jpg'],
  ['Postoperative-care-RC/videos/activity_precautions.mp4', 'rotator-cuff-tear', 'activity-precautions', 'Postoperative-care-RC/images/activity_precautions.jpg'],
  ['Postoperative-care-RC/videos/dressing.mp4', 'rotator-cuff-tear', 'getting-dressed', 'Postoperative-care-RC/images/dressing.jpg'],
  ['Postoperative-care-RC/videos/sleep_position.mp4', 'rotator-cuff-tear', 'sleep-semi-reclined', 'Postoperative-care-RC/images/sleep_position.jpg'],
  ['Postoperative-care-RC/videos/side_sleeping.mp4', 'rotator-cuff-tear', 'sleep-side-lying', 'Postoperative-care-RC/images/side_sleeping.jpg'],
  ['Postoperative-care-RC/videos/anat_tear.mp4', 'rotator-cuff-tear', 'anat-tear', 'Postoperative-care-RC/images/anat_tear.jpg'],
  ['Postoperative-care-RC/videos/anat_repair.mp4', 'rotator-cuff-tear', 'anat-repair', 'Postoperative-care-RC/images/anat_repair.jpg'],
  ['Postoperative-care-RC/videos/anat_healing.mp4', 'rotator-cuff-tear', 'anat-healing', 'Postoperative-care-RC/images/anat_healing.jpg'],
  ['Postoperative-care-RC/videos/anat_no_lift.mp4', 'rotator-cuff-tear', 'anat-no-lift', 'Postoperative-care-RC/images/anat_no_lift.jpg'],
  ['Postoperative-care-RC/videos/anat_sling.mp4', 'rotator-cuff-tear', 'anat-sling', 'Postoperative-care-RC/images/anat_sling.jpg'],

  // osteoporosis — the photographic set of 2026-12-31: ten-second clips. The
  // chin tuck and shoulder blade squeeze have a still only; the clips made for
  // them did not show the movement correctly.
  ['Osteoporosis-care/media/exercises/heel_raises.mp4', 'osteoporosis', 'heel-raises', null],
  ['Osteoporosis-care/media/exercises/hip_hinge.mp4', 'osteoporosis', 'hip-hinge', null],
  ['Osteoporosis-care/media/exercises/safe_pickup.mp4', 'osteoporosis', 'safe-pickup', null],
  ['Osteoporosis-care/media/exercises/sit_to_stand_hold.mp4', 'osteoporosis', 'sit-to-stand-hold', null],
  ['Osteoporosis-care/media/exercises/tandem_stand.mp4', 'osteoporosis', 'tandem-stand', null],
  ['Osteoporosis-care/media/exercises/wall_pushups.mp4', 'osteoporosis', 'wall-pushups', null],
  ['Osteoporosis-care/media/exercises/weight_shifts.mp4', 'osteoporosis', 'weight-shifts', null],
  ['Osteoporosis-care/media/exercises/sit_to_stand.mp4', 'osteoporosis', 'sit-to-stand', null],
  ['Osteoporosis-care/media/exercises/single_leg_stand_chair.mp4', 'osteoporosis', 'single-leg-stand-chair', null],
  ['Osteoporosis-care/media/exercises/seated_row_band.mp4', 'osteoporosis', 'seated-row-band', null],
  ['Osteoporosis-care/media/anatomy/anat_bone_loss.mp4', 'osteoporosis', 'anat-bone-loss', 'Osteoporosis-care/media/anatomy/anat_bone_loss.jpg'],
  ['Osteoporosis-care/media/anatomy/anat_spine_fracture.mp4', 'osteoporosis', 'anat-spine-fracture', 'Osteoporosis-care/media/anatomy/anat_spine_fracture.jpg'],
  ['Osteoporosis-care/media/anatomy/anat_hip_fracture.mp4', 'osteoporosis', 'anat-hip-fracture', 'Osteoporosis-care/media/anatomy/anat_hip_fracture.jpg'],
  ['Osteoporosis-care/media/anatomy/anat_dxa_scan.mp4', 'osteoporosis', 'anat-dxa-scan', 'Osteoporosis-care/media/anatomy/anat_dxa_scan.jpg'],
  ['Osteoporosis-care/media/anatomy/anat_calcium_absorption.mp4', 'osteoporosis', 'anat-calcium-absorption', 'Osteoporosis-care/media/anatomy/anat_calcium_absorption.jpg'],
  ['Osteoporosis-care/media/anatomy/anat_slow_breakdown.mp4', 'osteoporosis', 'anat-slow-breakdown', 'Osteoporosis-care/media/anatomy/anat_slow_breakdown.jpg'],
  ['Osteoporosis-care/media/anatomy/anat_build_bone.mp4', 'osteoporosis', 'anat-build-bone', 'Osteoporosis-care/media/anatomy/anat_build_bone.jpg'],
  ['Osteoporosis-care/media/anatomy/anat_muscle_support.mp4', 'osteoporosis', 'anat-muscle-support', 'Osteoporosis-care/media/anatomy/anat_muscle_support.jpg'],
];

/** Loose files: [source path, destination, max edge]. None at present. */
const loose = [];

/** With a slug, only that article's files are read and written. */
const only = process.argv[2];

const rows = [];

for (const [from, slug, name] of images) {
  if (only && slug !== only) continue;
  const out = join(IMG_OUT, slug, `${name}.webp`);
  await mkdir(dirname(out), { recursive: true });

  const input = sharp(join(SRC, from));
  const meta = await input.metadata();
  await input
    .resize({
      width: meta.width >= meta.height ? MAX_EDGE : null,
      height: meta.height > meta.width ? MAX_EDGE : null,
      withoutEnlargement: true,
    })
    .webp({ quality: 78 })
    .toFile(out);

  const before = (await stat(join(SRC, from))).size;
  const after = (await stat(out)).size;
  rows.push({ kind: 'image', from, out, before, after, note: `${meta.format} ${meta.width}×${meta.height}` });
}

const seen = new Map();
for (const [from, slug, name, still] of videos) {
  if (only && slug !== only) continue;
  const bytes = await readFile(join(SRC, from));
  const hash = createHash('sha256').update(bytes).digest('hex');
  const out = join(VID_OUT, slug, `${name}.mp4`);
  const poster = out.replace(/\.mp4$/, '.poster.webp');

  if (seen.has(hash)) {
    rows.push({ kind: 'video-dup', from, out, before: bytes.length, after: 0, note: `identical to ${seen.get(hash)}` });
    continue;
  }
  seen.set(hash, out);
  await mkdir(dirname(out), { recursive: true });

  let changed = true;
  try {
    changed = createHash('sha256').update(await readFile(out)).digest('hex') !== hash;
  } catch {
    /* new file */
  }
  if (changed) {
    await copyFile(join(SRC, from), out);
    await rm(poster, { force: true });
  }
  if (still) {
    await sharp(join(SRC, still)).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 72 }).toFile(poster);
  }
  rows.push({ kind: 'video', from, out, before: bytes.length, after: bytes.length, note: changed ? (still ? 'poster from still' : 'poster to cut') : 'unchanged' });
}

for (const [from, out, edge] of loose) {
  if (only && !out.includes(`/${only}/`)) continue;
  await mkdir(dirname(out), { recursive: true });
  await sharp(join(SRC, from))
    .resize({ width: edge, height: edge, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(out);
  rows.push({ kind: 'image', from, out, before: (await stat(join(SRC, from))).size, after: (await stat(out)).size, note: '' });
}

const kb = (n) => `${Math.round(n / 1024)} KB`;
for (const r of rows) {
  console.log(`${r.kind.padEnd(9)} ${r.out.padEnd(58)} ${kb(r.before).padStart(8)} → ${kb(r.after).padStart(8)}  ${r.note}`);
}
const before = rows.reduce((n, r) => n + r.before, 0);
const after = rows.reduce((n, r) => n + r.after, 0);
console.log(`\n${rows.length} files: ${kb(before)} → ${kb(after)}`);
await writeFile(
  'scripts/.import-app-media.report.json',
  JSON.stringify(rows, null, 2) + '\n',
);
