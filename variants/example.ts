/**
 * A tailored version is a function from the base resume to the one you send.
 * Copy this file to variants/<company>.ts (git-ignored, since it names a live application)
 * and build it with:  npm run build -- --variant <company>
 */
import type { Variant } from "../src/types.ts";

const example: Variant = (resume) => ({
  ...resume,
  experience: resume.experience.map((job, i) =>
    i === 0
      ? { ...job, highlights: ["A highlight written for this role", ...job.highlights] }
      : job,
  ),
});

export default example;
