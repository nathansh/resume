# Resume

My resume as code: typed content, rendered with React, printed to PDF by Playwright, and checked
in CI for what an applicant tracking system (ATS) will actually read.

<p>
  <img src="docs/preview-1.png" alt="Resume, page 1" width="49%">
  <img src="docs/preview-2.png" alt="Resume, page 2" width="49%">
</p>

The latest PDF is attached to every CI run as the `resume-pdf` artifact.

## Why

A resume is a document that gets parsed before a person reads it. Most layout tools make it easy
to produce a PDF that looks right and reads wrong: columns that interleave, icons that land
mid-sentence, fonts embedded as glyphs instead of text. This repo treats that as a test:

- **Reading order.** The PDF's text has to come out as header, profile, each job followed by its
  own highlights, then the sidebar. The test walks every job and highlight in the content and
  fails if any of them reads out of order.
- **Real text.** Chrome embeds variable fonts as Type 3 glyphs, which extract as nothing. The
  fonts here are static IBM Plex files, and the build fails if a Type 3 font appears.
- **Nothing clipped.** Pages are fixed US Letter boxes. The build fails if content overflows one,
  instead of quietly cutting off the last bullet.
- **No private details in public builds.** The phone number lives in a git-ignored file.

## Usage

Needs Node 20+, Google Chrome, and poppler (`brew install poppler`) for the ATS check.

```bash
npm install
npm run build                     # dist/Nathan Shubert-Harbison Resume.pdf (+ .html)
npm run build -- --variant acme   # tailored copy from variants/acme.ts
npm run check                     # typecheck, format, tests
npm run preview                   # public build plus the README images
```

## How it fits together

```
src/
  types.ts              content model (Resume, Job, SkillGroup, Variant)
  content/resume.ts     the content, the only file most edits touch
  components/           React components for pages, entries and skills
  styles/resume.css     print stylesheet; type matches nathansh.com
  lib/render.tsx        React to a single self-contained HTML file (fonts inlined)
  lib/pdf.ts            Playwright print, overflow guard, page previews
  lib/inspect.ts        poppler: fonts and reading order, as an ATS sees them
scripts/build.ts        CLI
tests/pdf.test.ts       the ATS checks above
variants/example.ts     how to tailor a version
```

**Tailored versions** are functions from the base resume to the one you send, so they only
describe what changes. Copy `variants/example.ts` to `variants/<company>.ts`. That folder is
git-ignored because a tailored version names a live application.

**Private details** go in `contact.local.json` (see `contact.local.example.json`). Local builds
merge it in; `--public` builds and CI leave it out.

**Page breaks** are set in content with `pageBreakBefore` on a job.

## Licence

The code is MIT (see `LICENSE`). The resume content in `src/content/` is mine and not licensed
for reuse. IBM Plex is licensed under the SIL Open Font License 1.1 (`src/fonts/OFL.txt`).
