import { execFileSync } from "node:child_process";

/** What an ATS sees: the PDF's fonts and its text in content-stream order (needs poppler). */
export interface PdfReport {
  pages: number;
  fonts: { name: string; type: string }[];
  /** Raw reading order, whitespace collapsed to single spaces. */
  text: string;
}

const run = (cmd: string, args: string[]) => execFileSync(cmd, args, { encoding: "utf8" });

export function hasPoppler(): boolean {
  try {
    execFileSync("pdftotext", ["-v"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

export function inspectPdf(path: string): PdfReport {
  const pages = Number(/^Pages:\s+(\d+)/m.exec(run("pdfinfo", [path]))?.[1] ?? 0);

  const fonts = run("pdffonts", [path])
    .split("\n")
    .slice(2)
    .filter(Boolean)
    .map((line) => {
      const [name = "", ...rest] = line.trim().split(/\s+/);
      const type = /Type 3|CID TrueType|TrueType|Type 1C?|CID Type 0C?/.exec(rest.join(" "));
      return { name, type: type?.[0] ?? "unknown" };
    });

  const text = run("pdftotext", ["-raw", path, "-"]).replace(/\s+/g, " ").trim();

  return { pages, fonts, text };
}

/** Problems that would make an ATS misread the resume. Empty means it reads cleanly. */
export function atsProblems(report: PdfReport): string[] {
  const problems: string[] = [];
  const type3 = report.fonts.filter((font) => font.type === "Type 3");
  if (type3.length > 0) {
    problems.push(`Type 3 fonts (unreadable as text): ${type3.map((f) => f.name).join(", ")}`);
  }
  return problems;
}
