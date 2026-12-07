import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { ResumeDocument } from "../components/Resume.tsx";
import type { Resume } from "../types.ts";

const stylesheet = new URL("../styles/resume.css", import.meta.url);

/** Inline the fonts as data URLs so the HTML is a single self-contained file. */
function inlineCss(): string {
  return readFileSync(stylesheet, "utf8").replace(
    /url\("(\.\.\/fonts\/[^"]+\.woff2)"\)/g,
    (_, path: string) => {
      const font = readFileSync(new URL(path, stylesheet)).toString("base64");
      return `url("data:font/woff2;base64,${font}")`;
    },
  );
}

export function renderHtml(resume: Resume): string {
  const body = renderToStaticMarkup(<ResumeDocument resume={resume} />);
  const title = renderToStaticMarkup(<title>{`${resume.name}, ${resume.role}`}</title>);
  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    `<head><meta charset="utf-8">${title}<style>${inlineCss()}</style></head>`,
    `<body>${body}</body>`,
    "</html>",
  ].join("\n");
}
