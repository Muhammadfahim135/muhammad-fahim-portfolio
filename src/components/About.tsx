import { Section } from './Section';

export function About() {
  return (
    <Section id="about" title="About me" className="bg-sunk">
      <div className="max-w-[44rem] space-y-6 text-title font-medium leading-snug tracking-tight">
        <p>
          I’m a software engineer who works mainly on the frontend, in React, Next.js and TypeScript, with
          working knowledge of Python and the REST backends behind the screen.
        </p>
      </div>
      <div className="mt-8 grid max-w-[46rem] gap-x-10 gap-y-5 text-lede text-muted md:grid-cols-2">
        <p>
          Most of what I know comes from building. On ProfessorOS I’m responsible for the frontend and the Analytics
          Dashboard module, inside a team that is building AI grading, plagiarism detection and proctoring alongside it.
          With ResumeRanker I turned raw resume text into a ranked shortlist.
        </p>
        <p>
          I’ve completed two internships and was recognised in both: the Best Award at DevelopersHub Corporation and a
          Certificate of Appreciation at TezHost. Next, I’m looking for a junior frontend or full stack role.
        </p>
      </div>
    </Section>
  );
}
