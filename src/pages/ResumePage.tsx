import type { ReactNode } from 'react';
import { Download, Printer } from 'lucide-react';
import { Layout } from '../components/Layout';
import { certificates, courseCertificates, CV_PDF, cvHeadline, cvSummary, education, person, projects, roles, skillGroups } from '../content';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9 print:mt-1.5">
      <h2 className="border-b-2 border-ink pb-1.5 text-xl font-bold tracking-tight print:border-b print:pb-0.5 print:text-[0.9375rem]">{title}</h2>
      <div className="mt-4 space-y-5 print:mt-1 print:space-y-1">{children}</div>
    </section>
  );
}

interface EntryProps {
  title: string;
  detail: string;
  date?: string;
  children?: ReactNode;
}

function Entry({ title, detail, date, children }: EntryProps) {
  return (
    <div className="break-inside-avoid">
      <div className="flex flex-col justify-between gap-x-6 sm:flex-row sm:items-baseline print:flex-row">
        <h3 className="text-lg font-bold print:text-[0.8125rem]">
          {title}
          <span className="font-normal text-muted">, {detail}</span>
        </h3>
        {date && <p className="shrink-0 text-muted">{date}</p>}
      </div>
      {children}
    </div>
  );
}

const bullets = 'mt-1.5 list-disc space-y-1 pl-5 marker:text-ink/40 print:mt-0.5 print:space-y-0';

export function ResumePage() {
  const professorOS = projects['professor-os'];
  const { clinic } = projects;
  const resumeRanker = projects['resume-ranker'];

  return (
    <Layout page="resume">
      <div className="shell py-10 md:py-14 print:max-w-none print:p-0">
        <div className="no-print mx-auto mb-6 flex max-w-[52rem] flex-wrap gap-3">
          <a href={CV_PDF} download className="btn btn-primary">
            <Download aria-hidden className="h-4 w-4" />
            Download PDF
          </a>
          <button type="button" onClick={() => window.print()} className="btn btn-outline">
            <Printer aria-hidden className="h-4 w-4" />
            Print this page
          </button>
        </div>

        <article className="mx-auto max-w-[52rem] rounded-2xl border border-ink/10 bg-surface px-5 py-8 sm:px-12 sm:py-12 print:max-w-none print:border-0 print:p-0 print:text-[0.71875rem] print:leading-[1.25]">
          <header>
            <h1 className="text-section font-extrabold print:text-2xl">{person.name}</h1>
            <p className="mt-2 text-xl font-semibold text-petrol print:mt-0.5 print:text-base">
              {cvHeadline}
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-muted print:mt-1 print:gap-y-0">
              <li>{person.location}</li>
              <li>{person.phone}</li>
              <li>
                <a href={`mailto:${person.email}`} className="underline underline-offset-4 hover:text-ink">
                  {person.email}
                </a>
              </li>
              <li>
                <a href={person.website} className="break-all underline underline-offset-4 hover:text-ink">
                  {person.websiteLabel}
                </a>
              </li>
              <li>
                <a href={person.linkedin} className="break-all underline underline-offset-4 hover:text-ink">
                  {person.linkedinLabel}
                </a>
              </li>
              <li>
                <a href={person.github} className="underline underline-offset-4 hover:text-ink">
                  {person.githubLabel}
                </a>
              </li>
            </ul>
          </header>

          <Block title="Professional summary">
            <p>{cvSummary}</p>
          </Block>

          <Block title="Technical skills">
            <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[10rem_minmax(0,1fr)] print:grid-cols-[8.5rem_minmax(0,1fr)] print:gap-y-0.5">
              {skillGroups.map((group) => (
                <div key={group.id} className="contents">
                  <dt className="font-bold">{group.cvLabel}</dt>
                  <dd className="mb-2 text-muted sm:mb-0">{group.skills.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block title="Projects">
            <Entry title={clinic.name} detail="full stack">
              <p className="mt-0.5 text-muted">
                {clinic.stack.join(', ')}.{' '}
                <a href={clinic.repo} className="underline underline-offset-4 hover:text-ink">
                  Source code<span className="sr-only"> for {clinic.name}</span>
                </a>
              </p>
              <ul className={bullets}>
                <li>
                  Built a web app for patient records, appointments, visits, prescriptions and billing, with a REST API of
                  68 endpoints and a PostgreSQL database of 14 tables.
                </li>
                <li>
                  Added JWT sign-in and separate permissions for admins, doctors and receptionists, checked by the API and
                  not only hidden in the interface.
                </li>
                <li>Added part payments with a payment history, reports that export to CSV, and an audit log of staff actions.</li>
              </ul>
            </Entry>
            <Entry title={professorOS.name} detail={professorOS.kind} date="Apr 2026 – Present">
              <p className="mt-0.5 text-muted">Final-year project. {professorOS.stack.join(', ')}</p>
              <ul className={bullets}>
                <li>
                  Responsible for the Flutter web frontend, course and assignment management, the Analytics Dashboard and
                  the PostgreSQL schema design in a three-person team.
                </li>
                <li>The Analytics Dashboard shows average grade, pass rate, at-risk students and grade distribution.</li>
                <li>
                  In development for Pakistani universities; scope includes AI grading, plagiarism detection and proctoring.
                </li>
              </ul>
            </Entry>
            <Entry title={resumeRanker.name} detail={resumeRanker.kind}>
              <p className="mt-0.5 text-muted">{resumeRanker.stack.join(', ')}</p>
              <ul className={bullets}>
                <li>Resume screening application that processes resume text and ranks candidates using TF-IDF.</li>
              </ul>
            </Entry>
          </Block>

          <Block title="Experience">
            {roles.map((role) => {
              const certificate = certificates[role.certificate];
              return (
                <Entry key={role.id} title={role.title} detail={`${role.company} (${role.context})`} date={role.period}>
                  <ul className={bullets}>
                    {role.points.map((point) => (
                      <li key={point}>
                        {point}{' '}
                        <a href={certificate.pdf} className="underline underline-offset-4 hover:text-ink">
                          Certificate{certificate.credentialId && ` ${certificate.credentialId}`}
                          <span className="sr-only"> from {role.company}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Entry>
              );
            })}
          </Block>

          <Block title="Education">
            <Entry title={`${education.degree} (${education.short})`} detail={`CGPA ${education.cgpa}`} date={education.period}>
              <p className="text-muted">{education.school}</p>
            </Entry>
          </Block>

          <Block title="Certifications">
            <ul className={bullets}>
              {courseCertificates.map((certificate) => (
                <li key={certificate.id}>
                  <a href={certificate.url} className="font-bold underline underline-offset-4">
                    {certificate.title}
                  </a>
                  , {certificate.provider} ({certificate.date}, ID {certificate.credentialId}).
                </li>
              ))}
            </ul>
          </Block>
        </article>
      </div>
    </Layout>
  );
}
