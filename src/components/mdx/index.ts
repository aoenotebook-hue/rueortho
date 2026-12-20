/**
 * Components available inside article MDX without an import. Register any new
 * one here and document it in docs/ARTICLE_TEMPLATE.md — those two go together.
 */
export { default as Callout } from '../Callout.astro';
export { default as KeyFacts } from './KeyFacts.astro';
export { default as RedFlags } from './RedFlags.astro';
export { default as Figure } from './Figure.astro';
export { default as Video } from './Video.astro';
export { default as ExerciseCard } from './ExerciseCard.astro';
export { default as Glossary } from './Glossary.astro';
export { default as DoctorChecklist } from './DoctorChecklist.astro';

/**
 * An HTML element override, not a component authors write by hand: every
 * markdown table in an article gets a scrolling wrapper. See Table.astro.
 */
export { default as table } from './Table.astro';

/**
 * `th` gets `scope="col"`, which markdown does not emit. See TableHeader.astro.
 */
export { default as th } from './TableHeader.astro';
export { default as FractureRepair } from './FractureRepair.astro';
