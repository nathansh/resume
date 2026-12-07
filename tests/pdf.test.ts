import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { paginate } from "../src/components/Resume.tsx";
import { atsProblems, inspectPdf, type PdfReport } from "../src/lib/inspect.ts";
import { loadResume } from "../src/lib/load.ts";
import { printPdf } from "../src/lib/pdf.ts";
import { renderHtml } from "../src/lib/render.tsx";
import type { Resume } from "../src/types.ts";

/** First words of a string, normalized the way the PDF text is. */
const lead = (text: string, words = 6) =>
  text.replace(/`/g, "").split(/\s+/).slice(0, words).join(" ");

describe("public PDF", () => {
  let resume: Resume;
  let report: PdfReport;

  beforeAll(async () => {
    resume = await loadResume({ isPublic: true });
    const pdf = join(mkdtempSync(join(tmpdir(), "resume-")), "resume.pdf");
    await printPdf(renderHtml(resume), pdf); // throws if any page overflows
    report = inspectPdf(pdf);
  }, 60_000);

  it("has one page per experience chunk", () => {
    expect(report.pages).toBe(paginate(resume.experience).length);
  });

  it("embeds only fonts an ATS can read as text", () => {
    expect(atsProblems(report)).toEqual([]);
    expect(report.fonts.map((f) => f.name).join()).toMatch(/IBMPlexSans/);
  });

  it("reads in order: header, profile, each job with its highlights, then the sidebar", () => {
    const anchors = [
      resume.name,
      resume.contact.email,
      lead(resume.profile),
      ...resume.experience.flatMap((job) => [
        job.title,
        job.company,
        ...job.highlights.map((h) => lead(h)),
      ]),
      ...resume.projects.flatMap((p) => p.highlights.map((h) => lead(h))),
    ];
    const sidebar = report.text.indexOf("SKILLS");

    let cursor = 0;
    for (const anchor of anchors) {
      const at = report.text.indexOf(anchor, cursor);
      const context = [
        `"${anchor}" should read after position ${cursor}`,
        `first found at ${report.text.indexOf(anchor)}`,
        `text from ${cursor}: ${report.text.slice(cursor, cursor + 600)}`,
      ].join("\n");
      expect(at, context).toBeGreaterThanOrEqual(cursor);
      cursor = at;
    }
    // Page 1's sidebar comes after page 1's main column, before page 2 starts.
    const firstOnPage2 = paginate(resume.experience)[1]?.[0];
    if (firstOnPage2) {
      expect(sidebar).toBeGreaterThan(report.text.indexOf(resume.experience[0]!.title));
      expect(sidebar).toBeLessThan(report.text.indexOf(lead(firstOnPage2.highlights[0]!)));
    }
  });

  it("leaves private details out", () => {
    expect(resume.contact.phone).toBeUndefined();
    expect(report.text).not.toMatch(/\+\d[\d ]{7,}/);
  });
});
