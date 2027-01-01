import type { ImageMetadata } from 'astro';
import aclAclTear from '/public/media/acl-injury/acl-tear.poster.webp';
import aclAnklePumps from '/public/media/acl-injury/ankle-pumps.poster.webp';
import aclBraceSkinCheck from '/public/media/acl-injury/brace-skin-check.poster.webp';
import aclCrutches from '/public/media/acl-injury/crutches.poster.webp';
import aclGentleHeelSlide from '/public/media/acl-injury/gentle-heel-slide.poster.webp';
import aclGraftHealing from '/public/media/acl-injury/graft-healing.poster.webp';
import aclHeelProp from '/public/media/acl-injury/heel-prop.poster.webp';
import aclHopAndHold from '/public/media/acl-injury/hop-and-hold.poster.webp';
import aclIceAndElevation from '/public/media/acl-injury/ice-and-elevation.poster.webp';
import aclLungeWarmUp from '/public/media/acl-injury/lunge-warm-up.poster.webp';
import aclNewGraft from '/public/media/acl-injury/new-graft.poster.webp';
import aclRecoveryStages from '/public/media/acl-injury/recovery-stages.poster.webp';
import aclShowering from '/public/media/acl-injury/showering.poster.webp';
import aclSingleLegBalance from '/public/media/acl-injury/single-leg-balance.poster.webp';
import aclSleepHeelOnPillow from '/public/media/acl-injury/sleep-heel-on-pillow.poster.webp';
import aclSoftLanding from '/public/media/acl-injury/soft-landing.poster.webp';
import aclWalkToJog from '/public/media/acl-injury/walk-to-jog.poster.webp';
import exerciseCrutchesFront from '/public/media/exercises/crutches-front.poster.webp';
import exerciseDoubleLegHeelRaise from '/public/media/exercises/double-leg-heel-raise.poster.webp';
import exerciseEvenWalking from '/public/media/exercises/even-walking.poster.webp';
import exerciseHamstringBridge from '/public/media/exercises/hamstring-bridge.poster.webp';
import exerciseHeelSlide from '/public/media/exercises/heel-slide.poster.webp';
import exerciseMiniSquat from '/public/media/exercises/mini-squat.poster.webp';
import exerciseSeatedKneeExtension from '/public/media/exercises/seated-knee-extension.poster.webp';
import exerciseSingleLegHeelRaise from '/public/media/exercises/single-leg-heel-raise.poster.webp';
import exerciseSingleLegPress from '/public/media/exercises/single-leg-press.poster.webp';
import exerciseSingleLegStand from '/public/media/exercises/single-leg-stand.poster.webp';
import exerciseStepDown from '/public/media/exercises/step-down.poster.webp';
import exerciseStepUp from '/public/media/exercises/step-up.poster.webp';
import exerciseStraightLegRaise from '/public/media/exercises/straight-leg-raise.poster.webp';
import exerciseThighTightening from '/public/media/exercises/thigh-tightening.poster.webp';
import frozenAssistedExternalRotation from '../assets/conditions/frozen-shoulder/assisted-external-rotation.webp';
import frozenBandExternalRotation from '../assets/conditions/frozen-shoulder/band-external-rotation.webp';
import frozenBandInternalRotation from '../assets/conditions/frozen-shoulder/band-internal-rotation.webp';
import frozenBandRow from '../assets/conditions/frozen-shoulder/band-row.webp';
import frozenCrossBodyStretch from '/public/media/frozen-shoulder/cross-body-stretch.poster.webp';
import frozenExternalRotationStretch from '../assets/conditions/frozen-shoulder/external-rotation-stretch.webp';
import frozenFingerWalk from '/public/media/frozen-shoulder/finger-walk.poster.webp';
import frozenFourStages from '/public/media/frozen-shoulder/four-stages.poster.webp';
import frozenGettingDressed from '/public/media/frozen-shoulder/getting-dressed.poster.webp';
import frozenGentleMovement from '/public/media/frozen-shoulder/gentle-movement.poster.webp';
import frozenLevel1 from '/public/media/frozen-shoulder/level-1-self-care.poster.webp';
import frozenLevel2 from '/public/media/frozen-shoulder/level-2-everyday-reach.poster.webp';
import frozenLevel3 from '/public/media/frozen-shoulder/level-3-load.poster.webp';
import frozenLevel4 from '/public/media/frozen-shoulder/level-4-your-life.poster.webp';
import frozenIceOrHeat from '/public/media/frozen-shoulder/ice-or-heat.poster.webp';
import frozenLightForwardRaise from '../assets/conditions/frozen-shoulder/light-forward-raise.webp';
import frozenLoadedCarry from '../assets/conditions/frozen-shoulder/loaded-carry.webp';
import frozenPendulum from '../assets/conditions/frozen-shoulder/pendulum.webp';
import frozenScapularSetting from '/public/media/frozen-shoulder/scapular-setting.poster.webp';
import frozenShowering from '/public/media/frozen-shoulder/showering.poster.webp';
import frozenSleepBackSupported from '/public/media/frozen-shoulder/sleep-back-supported.poster.webp';
import frozenSleepNightWaking from '/public/media/frozen-shoulder/sleep-night-waking.poster.webp';
import frozenSleepProppedUpright from '/public/media/frozen-shoulder/sleep-propped-upright.poster.webp';
import frozenSleepSideLying from '/public/media/frozen-shoulder/sleep-side-lying.poster.webp';
import frozenStage1 from '/public/media/frozen-shoulder/stage-1.poster.webp';
import frozenStage2 from '/public/media/frozen-shoulder/stage-2.poster.webp';
import frozenStage3 from '/public/media/frozen-shoulder/stage-3.poster.webp';
import frozenStage4 from '/public/media/frozen-shoulder/stage-4.poster.webp';
import frozenStickAssistedElevation from '../assets/conditions/frozen-shoulder/stick-assisted-elevation.webp';
import frozenTowelInternalRotation from '../assets/conditions/frozen-shoulder/towel-internal-rotation.webp';
import frozenWallSlide from '/public/media/frozen-shoulder/wall-slide.poster.webp';
import osteoporosisAnatBoneLoss from '/public/media/osteoporosis/anat-bone-loss.poster.webp';
import osteoporosisAnatBuildBone from '/public/media/osteoporosis/anat-build-bone.poster.webp';
import osteoporosisAnatCalciumAbsorption from '/public/media/osteoporosis/anat-calcium-absorption.poster.webp';
import osteoporosisAnatDxaScan from '/public/media/osteoporosis/anat-dxa-scan.poster.webp';
import osteoporosisAnatHipFracture from '/public/media/osteoporosis/anat-hip-fracture.poster.webp';
import osteoporosisAnatMuscleSupport from '/public/media/osteoporosis/anat-muscle-support.poster.webp';
import osteoporosisAnatSlowBreakdown from '/public/media/osteoporosis/anat-slow-breakdown.poster.webp';
import osteoporosisAnatSpineFracture from '/public/media/osteoporosis/anat-spine-fracture.poster.webp';
import osteoporosisHeelRaises from '../assets/conditions/osteoporosis/heel-raises.webp';
import osteoporosisHipHinge from '../assets/conditions/osteoporosis/hip-hinge.webp';
import osteoporosisSafePickup from '../assets/conditions/osteoporosis/safe-pickup.webp';
import osteoporosisSeatedRowBand from '../assets/conditions/osteoporosis/seated-row-band.webp';
import osteoporosisSitToStandHold from '../assets/conditions/osteoporosis/sit-to-stand-hold.webp';
import osteoporosisSitToStand from '../assets/conditions/osteoporosis/sit-to-stand.webp';
import osteoporosisSingleLegStandChair from '../assets/conditions/osteoporosis/single-leg-stand-chair.webp';
import osteoporosisTandemStand from '../assets/conditions/osteoporosis/tandem-stand.webp';
import osteoporosisWallPushups from '../assets/conditions/osteoporosis/wall-pushups.webp';
import osteoporosisWeightShifts from '../assets/conditions/osteoporosis/weight-shifts.webp';
import rotatorActivityPrecautions from '/public/media/rotator-cuff-tear/activity-precautions.poster.webp';
import rotatorAnatHealing from '/public/media/rotator-cuff-tear/anat-healing.poster.webp';
import rotatorAnatNoLift from '/public/media/rotator-cuff-tear/anat-no-lift.poster.webp';
import rotatorAnatRepair from '/public/media/rotator-cuff-tear/anat-repair.poster.webp';
import rotatorAnatSling from '/public/media/rotator-cuff-tear/anat-sling.poster.webp';
import rotatorAnatTear from '/public/media/rotator-cuff-tear/anat-tear.poster.webp';
import rotatorGettingDressed from '/public/media/rotator-cuff-tear/getting-dressed.poster.webp';
import rotatorGripPump from '/public/media/rotator-cuff-tear/grip-pump.poster.webp';
import rotatorIce from '/public/media/rotator-cuff-tear/ice.poster.webp';
import rotatorPassiveForwardElevation from '/public/media/rotator-cuff-tear/passive-forward-elevation.poster.webp';
import rotatorPendulum from '/public/media/rotator-cuff-tear/pendulum.poster.webp';
import rotatorScapularSqueeze from '/public/media/rotator-cuff-tear/scapular-squeeze.poster.webp';
import rotatorSleepSemiReclined from '/public/media/rotator-cuff-tear/sleep-semi-reclined.poster.webp';
import rotatorSleepSideLying from '/public/media/rotator-cuff-tear/sleep-side-lying.poster.webp';
import rotatorSlingWear from '/public/media/rotator-cuff-tear/sling-wear.poster.webp';
import rotatorStickAssistedElevation from '../assets/conditions/rotator-cuff-tear/stick-assisted-elevation.webp';
import rotatorSupineArmRaise from '/public/media/rotator-cuff-tear/supine-arm-raise.poster.webp';
import rotatorWallCrawl from '/public/media/rotator-cuff-tear/wall-crawl.poster.webp';
import rotatorWristAndElbow from '/public/media/rotator-cuff-tear/wrist-and-elbow.poster.webp';
import aclChangeOfDirection from '/public/media/acl-injury/change-of-direction.poster.webp';
import aclStrengthTwiceWeekly from '/public/media/acl-injury/strength-twice-weekly.poster.webp';
import aclTeamPractice from '/public/media/acl-injury/team-practice.poster.webp';
import exerciseStationaryBike from '/public/media/exercises/stationary-bike.poster.webp';
import rotatorJobPractice from '/public/media/rotator-cuff-tear/job-practice.poster.webp';
import rotatorSetOutShirts from '/public/media/rotator-cuff-tear/set-out-shirts.poster.webp';

/**
 * The poster frame of each demonstration clip, for its gallery-card icon.
 *
 * The author asked on 2026-09-20 for every card on the videos tab to carry a
 * picture from inside that clip. There already is one:
 * `scripts/make-video-posters.mjs` cuts a frame at 20% of each clip's duration
 * to `<name>.poster.webp` beside it, and `<Video>` picks that up by
 * convention. This file hands the same frame to `Card.astro`, so a gallery row
 * shows what the clip shows rather than a generic play glyph.
 *
 * **The posters live in `public/`, so they are imported by project-root path.**
 * Vite resolves it and Astro treats the file as an ordinary asset, which is
 * what lets `<Image>` emit a ~3 KB webp for the 56/68px box instead of serving
 * the 960px poster — 17–40 KB each, 520 KB for the set — behind a thumbnail.
 * The originals stay in `dist/media/` for `<Video>` to use.
 *
 * **Explicit imports rather than an `import.meta.glob`**, for the
 * reason `lib/topic-images.ts` records at length: an eager glob imports
 * everything it matches and Astro emits every module it has imported, so the
 * glob version of that file put 8 MB of unrequested full-size copies into
 * `dist/_astro/`. Explicit imports also fail the build when a poster is
 * renamed, rather than the card quietly losing its picture.
 *
 * **A clip on an exercise card has no poster file**: the card's own still is
 * its poster, so the gallery takes the same still from `src/assets/` — the
 * importer writes both to the same slug and name, which is what the second
 * half of the list relies on.
 *
 * Keyed by the clip's own `src`. The list was regenerated on 2026-09-23 from
 * what is on disk, when the frozen shoulder, rotator cuff and osteoporosis
 * clips were refreshed from the apps.
 */

const posters: Record<string, ImageMetadata> = {
  '/media/acl-injury/acl-tear.mp4': aclAclTear,
  '/media/acl-injury/ankle-pumps.mp4': aclAnklePumps,
  '/media/acl-injury/brace-skin-check.mp4': aclBraceSkinCheck,
  '/media/acl-injury/crutches.mp4': aclCrutches,
  '/media/acl-injury/gentle-heel-slide.mp4': aclGentleHeelSlide,
  '/media/acl-injury/graft-healing.mp4': aclGraftHealing,
  '/media/acl-injury/heel-prop.mp4': aclHeelProp,
  '/media/acl-injury/hop-and-hold.mp4': aclHopAndHold,
  '/media/acl-injury/ice-and-elevation.mp4': aclIceAndElevation,
  '/media/acl-injury/lunge-warm-up.mp4': aclLungeWarmUp,
  '/media/acl-injury/new-graft.mp4': aclNewGraft,
  '/media/acl-injury/recovery-stages.mp4': aclRecoveryStages,
  '/media/acl-injury/showering.mp4': aclShowering,
  '/media/acl-injury/single-leg-balance.mp4': aclSingleLegBalance,
  '/media/acl-injury/sleep-heel-on-pillow.mp4': aclSleepHeelOnPillow,
  '/media/acl-injury/soft-landing.mp4': aclSoftLanding,
  '/media/acl-injury/walk-to-jog.mp4': aclWalkToJog,
  '/media/exercises/crutches-front.mp4': exerciseCrutchesFront,
  '/media/exercises/double-leg-heel-raise.mp4': exerciseDoubleLegHeelRaise,
  '/media/exercises/even-walking.mp4': exerciseEvenWalking,
  '/media/exercises/hamstring-bridge.mp4': exerciseHamstringBridge,
  '/media/exercises/heel-slide.mp4': exerciseHeelSlide,
  '/media/exercises/mini-squat.mp4': exerciseMiniSquat,
  '/media/exercises/seated-knee-extension.mp4': exerciseSeatedKneeExtension,
  '/media/exercises/single-leg-heel-raise.mp4': exerciseSingleLegHeelRaise,
  '/media/exercises/single-leg-press.mp4': exerciseSingleLegPress,
  '/media/exercises/single-leg-stand.mp4': exerciseSingleLegStand,
  '/media/exercises/step-down.mp4': exerciseStepDown,
  '/media/exercises/step-up.mp4': exerciseStepUp,
  '/media/exercises/straight-leg-raise.mp4': exerciseStraightLegRaise,
  '/media/exercises/thigh-tightening.mp4': exerciseThighTightening,
  '/media/frozen-shoulder/assisted-external-rotation.mp4': frozenAssistedExternalRotation,
  '/media/frozen-shoulder/band-external-rotation.mp4': frozenBandExternalRotation,
  '/media/frozen-shoulder/band-internal-rotation.mp4': frozenBandInternalRotation,
  '/media/frozen-shoulder/band-row.mp4': frozenBandRow,
  '/media/frozen-shoulder/cross-body-stretch.mp4': frozenCrossBodyStretch,
  '/media/frozen-shoulder/external-rotation-stretch.mp4': frozenExternalRotationStretch,
  '/media/frozen-shoulder/finger-walk.mp4': frozenFingerWalk,
  '/media/frozen-shoulder/four-stages.mp4': frozenFourStages,
  '/media/frozen-shoulder/getting-dressed.mp4': frozenGettingDressed,
  '/media/frozen-shoulder/gentle-movement.mp4': frozenGentleMovement,
  '/media/frozen-shoulder/level-1-self-care.mp4': frozenLevel1,
  '/media/frozen-shoulder/level-2-everyday-reach.mp4': frozenLevel2,
  '/media/frozen-shoulder/level-3-load.mp4': frozenLevel3,
  '/media/frozen-shoulder/level-4-your-life.mp4': frozenLevel4,
  '/media/frozen-shoulder/ice-or-heat.mp4': frozenIceOrHeat,
  '/media/frozen-shoulder/light-forward-raise.mp4': frozenLightForwardRaise,
  '/media/frozen-shoulder/loaded-carry.mp4': frozenLoadedCarry,
  '/media/frozen-shoulder/pendulum.mp4': frozenPendulum,
  '/media/frozen-shoulder/scapular-setting.mp4': frozenScapularSetting,
  '/media/frozen-shoulder/showering.mp4': frozenShowering,
  '/media/frozen-shoulder/sleep-back-supported.mp4': frozenSleepBackSupported,
  '/media/frozen-shoulder/sleep-night-waking.mp4': frozenSleepNightWaking,
  '/media/frozen-shoulder/sleep-propped-upright.mp4': frozenSleepProppedUpright,
  '/media/frozen-shoulder/sleep-side-lying.mp4': frozenSleepSideLying,
  '/media/frozen-shoulder/stage-1.mp4': frozenStage1,
  '/media/frozen-shoulder/stage-2.mp4': frozenStage2,
  '/media/frozen-shoulder/stage-3.mp4': frozenStage3,
  '/media/frozen-shoulder/stage-4.mp4': frozenStage4,
  '/media/frozen-shoulder/stick-assisted-elevation.mp4': frozenStickAssistedElevation,
  '/media/frozen-shoulder/towel-internal-rotation.mp4': frozenTowelInternalRotation,
  '/media/frozen-shoulder/wall-slide.mp4': frozenWallSlide,
  '/media/osteoporosis/anat-bone-loss.mp4': osteoporosisAnatBoneLoss,
  '/media/osteoporosis/anat-build-bone.mp4': osteoporosisAnatBuildBone,
  '/media/osteoporosis/anat-calcium-absorption.mp4': osteoporosisAnatCalciumAbsorption,
  '/media/osteoporosis/anat-dxa-scan.mp4': osteoporosisAnatDxaScan,
  '/media/osteoporosis/anat-hip-fracture.mp4': osteoporosisAnatHipFracture,
  '/media/osteoporosis/anat-muscle-support.mp4': osteoporosisAnatMuscleSupport,
  '/media/osteoporosis/anat-slow-breakdown.mp4': osteoporosisAnatSlowBreakdown,
  '/media/osteoporosis/anat-spine-fracture.mp4': osteoporosisAnatSpineFracture,
  '/media/osteoporosis/heel-raises.mp4': osteoporosisHeelRaises,
  '/media/osteoporosis/hip-hinge.mp4': osteoporosisHipHinge,
  '/media/osteoporosis/safe-pickup.mp4': osteoporosisSafePickup,
  '/media/osteoporosis/seated-row-band.mp4': osteoporosisSeatedRowBand,
  '/media/osteoporosis/sit-to-stand-hold.mp4': osteoporosisSitToStandHold,
  '/media/osteoporosis/sit-to-stand.mp4': osteoporosisSitToStand,
  '/media/osteoporosis/single-leg-stand-chair.mp4': osteoporosisSingleLegStandChair,
  '/media/osteoporosis/tandem-stand.mp4': osteoporosisTandemStand,
  '/media/osteoporosis/wall-pushups.mp4': osteoporosisWallPushups,
  '/media/osteoporosis/weight-shifts.mp4': osteoporosisWeightShifts,
  '/media/rotator-cuff-tear/activity-precautions.mp4': rotatorActivityPrecautions,
  '/media/rotator-cuff-tear/anat-healing.mp4': rotatorAnatHealing,
  '/media/rotator-cuff-tear/anat-no-lift.mp4': rotatorAnatNoLift,
  '/media/rotator-cuff-tear/anat-repair.mp4': rotatorAnatRepair,
  '/media/rotator-cuff-tear/anat-sling.mp4': rotatorAnatSling,
  '/media/rotator-cuff-tear/anat-tear.mp4': rotatorAnatTear,
  '/media/rotator-cuff-tear/getting-dressed.mp4': rotatorGettingDressed,
  '/media/rotator-cuff-tear/grip-pump.mp4': rotatorGripPump,
  '/media/rotator-cuff-tear/ice.mp4': rotatorIce,
  '/media/rotator-cuff-tear/passive-forward-elevation.mp4': rotatorPassiveForwardElevation,
  '/media/rotator-cuff-tear/pendulum.mp4': rotatorPendulum,
  '/media/rotator-cuff-tear/scapular-squeeze.mp4': rotatorScapularSqueeze,
  '/media/rotator-cuff-tear/sleep-semi-reclined.mp4': rotatorSleepSemiReclined,
  '/media/rotator-cuff-tear/sleep-side-lying.mp4': rotatorSleepSideLying,
  '/media/rotator-cuff-tear/sling-wear.mp4': rotatorSlingWear,
  '/media/rotator-cuff-tear/stick-assisted-elevation.mp4': rotatorStickAssistedElevation,
  '/media/rotator-cuff-tear/supine-arm-raise.mp4': rotatorSupineArmRaise,
  '/media/rotator-cuff-tear/wall-crawl.mp4': rotatorWallCrawl,
  '/media/rotator-cuff-tear/wrist-and-elbow.mp4': rotatorWristAndElbow,
  '/media/acl-injury/change-of-direction.mp4': aclChangeOfDirection,
  '/media/acl-injury/strength-twice-weekly.mp4': aclStrengthTwiceWeekly,
  '/media/acl-injury/team-practice.mp4': aclTeamPractice,
  '/media/exercises/stationary-bike.mp4': exerciseStationaryBike,
  '/media/rotator-cuff-tear/job-practice.mp4': rotatorJobPractice,
  '/media/rotator-cuff-tear/set-out-shirts.mp4': rotatorSetOutShirts,
};

export function getVideoPoster(src: string): ImageMetadata | undefined {
  return posters[src];
}
