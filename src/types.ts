/**
 * The resume's content model. Everything that renders comes from one `Resume` value,
 * so a tailored version is just a function from `Resume` to `Resume`.
 *
 * Text fields accept inline code in backticks, e.g. "including `/pr-preflight`".
 */

export interface Link {
  label: string;
  url: string;
}

export interface Contact {
  email: string;
  site: Link;
  linkedin: Link;
  location: string;
  pronouns?: string;
  /** Private: supplied by contact.local.json at build time, never committed. */
  phone?: string;
}

export interface Entry {
  title: string;
  /** Free-form so precision can match the source: "May 2026", "2016", "Ongoing". */
  start: string;
  end?: string;
  highlights: string[];
}

export interface Job extends Entry {
  company: string;
  /** What the company does, when the name alone doesn't say it. */
  descriptor?: string;
  location: string;
  /** Start a new page before this job. */
  pageBreakBefore?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Resume {
  name: string;
  role: string;
  contact: Contact;
  profile: string;
  experience: Job[];
  projects: Entry[];
  skills: SkillGroup[];
  music?: string;
}

/** A tailored version: takes the base resume and returns the one to build. */
export type Variant = (resume: Resume) => Resume;
