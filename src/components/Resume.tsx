import type { Contact, Entry, Job, Resume, SkillGroup } from "../types.ts";
import { Rich } from "./Rich.tsx";

/** Split experience into pages at each `pageBreakBefore`. */
export function paginate(jobs: Job[]): Job[][] {
  return jobs.reduce<Job[][]>((pages, job) => {
    const current = pages.at(-1);
    if (!current || job.pageBreakBefore) pages.push([job]);
    else current.push(job);
    return pages;
  }, []);
}

export function ResumeDocument({ resume }: { resume: Resume }) {
  const pages = paginate(resume.experience);
  return (
    <>
      {pages.map((jobs, index) => (
        <Page key={index} resume={resume} jobs={jobs} index={index} total={pages.length} />
      ))}
    </>
  );
}

interface PageProps {
  resume: Resume;
  jobs: Job[];
  index: number;
  total: number;
}

function Page({ resume, jobs, index, total }: PageProps) {
  const isFirst = index === 0;
  const isLast = index === total - 1;

  return (
    <div className="page">
      {isFirst ? <Masthead resume={resume} /> : <RunningHead resume={resume} />}

      {/* main comes first in the DOM so PDF text (and an ATS) reads it before the sidebar */}
      <div className="grid">
        <main>
          {isFirst && (
            <section>
              <h2 className="label">Profile</h2>
              <p className="profile">
                <Rich text={resume.profile} />
              </p>
            </section>
          )}

          <section>
            <h2 className="label">{isFirst ? "Experience" : "Experience, continued"}</h2>
            {jobs.map((job) => (
              <EntryBlock key={`${job.company}-${job.start}`} entry={job} org={orgLine(job)} />
            ))}
          </section>

          {isLast && resume.projects.length > 0 && (
            <section>
              <h2 className="label">Independent projects</h2>
              {resume.projects.map((project) => (
                <EntryBlock key={project.title} entry={project} />
              ))}
            </section>
          )}
        </main>

        <aside>
          {isFirst && (
            <>
              <section>
                <h2 className="label">Skills</h2>
                {resume.skills.map((group) => (
                  <Skills key={group.label} group={group} />
                ))}
              </section>
              {resume.music && (
                <section>
                  <h2 className="label">Music</h2>
                  <p className="note">{resume.music}</p>
                </section>
              )}
            </>
          )}
        </aside>
      </div>

      <footer className="folio">
        <span>{resume.name}</span>
        <span>
          {index + 1} / {total}
        </span>
      </footer>
    </div>
  );
}

function Masthead({ resume }: { resume: Resume }) {
  return (
    <header className="masthead">
      <div>
        <h1>{resume.name}</h1>
        <p className="role">{resume.role}</p>
      </div>
      <ContactList contact={resume.contact} />
    </header>
  );
}

function ContactList({ contact }: { contact: Contact }) {
  const place = [contact.location, contact.pronouns].filter(Boolean).join(" · ");
  return (
    <ul className="contact">
      <li>
        <a href={contact.site.url}>{contact.site.label}</a>
      </li>
      <li>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </li>
      <li>
        <a href={contact.linkedin.url}>{contact.linkedin.label}</a>
      </li>
      {contact.phone && <li>{contact.phone}</li>}
      <li>{place}</li>
    </ul>
  );
}

function RunningHead({ resume }: { resume: Resume }) {
  return (
    <div className="running">
      <span>
        {resume.name} · {resume.role}
      </span>
      <span>{resume.contact.site.label}</span>
    </div>
  );
}

function EntryBlock({ entry, org }: { entry: Entry; org?: string }) {
  const dates = entry.end ? `${entry.start} – ${entry.end}` : entry.start;
  return (
    <article className="entry">
      <div className="entry-head">
        <h3>{entry.title}</h3>
        <span className="date">{dates}</span>
      </div>
      {org && <p className="org">{org}</p>}
      <ul>
        {entry.highlights.map((highlight) => (
          <li key={highlight}>
            <Rich text={highlight} />
          </li>
        ))}
      </ul>
    </article>
  );
}

function Skills({ group }: { group: SkillGroup }) {
  return (
    <div className="group">
      <h4>{group.label}</h4>
      <ul className="chips">
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function orgLine(job: Job): string {
  return [job.company, job.descriptor, job.location].filter(Boolean).join(" · ");
}
