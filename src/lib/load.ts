import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { resume as base } from "../content/resume.ts";
import type { Contact, Resume, Variant } from "../types.ts";

export const root = resolve(import.meta.dirname, "../..");

export interface LoadOptions {
  /** Name of a file in variants/ (without .ts) to apply on top of the base resume. */
  variant?: string;
  /** Leave out private details (contact.local.json), e.g. for CI and the README preview. */
  isPublic?: boolean;
}

function localContact(): Partial<Contact> {
  const path = resolve(root, "contact.local.json");
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as Partial<Contact>) : {};
}

export async function loadResume({ variant, isPublic = false }: LoadOptions = {}): Promise<Resume> {
  let resume = structuredClone(base);

  if (!isPublic) {
    resume.contact = { ...resume.contact, ...localContact() };
  }

  if (variant) {
    const path = resolve(root, "variants", `${variant}.ts`);
    if (!existsSync(path)) throw new Error(`No variant at variants/${variant}.ts`);
    const { default: apply } = (await import(pathToFileURL(path).href)) as { default: Variant };
    resume = apply(resume);
  }

  return resume;
}
