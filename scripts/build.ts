/**
 * Build the resume PDF (and its HTML) into dist/.
 *
 *   npm run build                      personal copy, with private contact details
 *   npm run build -- --variant acme    tailored copy from variants/acme.ts
 *   npm run build:public               no private details (what CI builds)
 *   npm run preview                    public build plus docs/preview-*.png for the README
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";
import { atsProblems, hasPoppler, inspectPdf } from "../src/lib/inspect.ts";
import { loadResume, root } from "../src/lib/load.ts";
import { printPdf } from "../src/lib/pdf.ts";
import { renderHtml } from "../src/lib/render.tsx";

const { values } = parseArgs({
  options: {
    variant: { type: "string" },
    public: { type: "boolean", default: false },
    preview: { type: "boolean", default: false },
  },
});

const resume = await loadResume({ variant: values.variant, isPublic: values.public });

const baseName = `${resume.name} Resume${values.variant ? ` (${values.variant})` : ""}`;
const dist = resolve(root, "dist");
const htmlPath = resolve(dist, `${baseName}.html`);
const pdfPath = resolve(dist, `${baseName}.pdf`);

const html = renderHtml(resume);
mkdirSync(dist, { recursive: true });
writeFileSync(htmlPath, html);

await printPdf(html, pdfPath, {
  previewDir: values.preview ? resolve(root, "docs") : undefined,
});

console.log(`Built ${pdfPath}`);

if (hasPoppler()) {
  const report = inspectPdf(pdfPath);
  const problems = atsProblems(report);
  console.log(`${report.pages} pages, fonts: ${report.fonts.map((f) => f.name).join(", ")}`);
  if (problems.length > 0) {
    console.error(problems.map((p) => `ATS: ${p}`).join("\n"));
    process.exit(1);
  }
} else {
  console.warn("poppler not found: skipped the ATS check (brew install poppler)");
}
