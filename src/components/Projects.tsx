import type { ReactNode } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import clinicShot from '../assets/clinic-appointments.webp';
import clinicShotSmall from '../assets/clinic-appointments-800.webp';
import nursery from '../assets/paradise-nursery.webp';
import nurserySmall from '../assets/paradise-nursery-720.webp';
import { person, projects, type Project } from '../content';
import { TermMatrix } from './visuals/TermMatrix';

function Stack({ items }: { items: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-ink/[0.07] px-2.5 py-1 text-sm font-medium">
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.repo && !project.demo) {
    return (
      <p className="text-muted">
        The code isn’t public.{' '}
        <a href="#contact" className="link">
          Ask me for a walkthrough
        </a>
      </p>
    );
  }
  return (
    <div className="flex flex-wrap gap-3">
      {project.repo && (
        <a href={project.repo} className="btn btn-outline">
          <Github aria-hidden className="h-4 w-4" />
          Source code
          <span className="sr-only"> for {project.name}</span>
        </a>
      )}
      {project.demo && (
        <a href={project.demo} className="btn btn-primary">
          Live demo
          <span className="sr-only"> of {project.name}</span>
          <ArrowUpRight aria-hidden className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

function ProjectHeading({ project }: { project: Project }) {
  return (
    <>
      <h3 className="text-title font-bold">{project.name}</h3>
      <p className="mt-1 text-lg font-medium text-petrol">{project.kind}</p>
    </>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-mark">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function MediumProject({ project, visual }: { project: Project; visual: ReactNode }) {
  return (
    <article className="rise flex flex-col">
      <div className="aspect-[4/3] sm:aspect-[16/11]">{visual}</div>
      <div className="mt-6 flex flex-1 flex-col gap-5">
        <div>
          <ProjectHeading project={project} />
          <p className="mt-3 max-w-prose text-muted">{project.summary}</p>
        </div>
        <FeatureList items={project.features} />
        <Stack items={project.stack} />
        <div className="mt-auto pt-1">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const professorOS = projects['professor-os'];
  const { clinic } = projects;
  const emotion = projects['emotion-detector'];

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 md:py-28">
      <div className="shell">
        <h2 id="projects-title" className="text-section font-bold">
          Projects
        </h2>

        <article className="rise mt-10 grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <ProjectHeading project={professorOS} />
            <p className="mt-4 max-w-prose text-lede text-muted">{professorOS.summary}</p>
            <p className="mt-5 max-w-prose text-lede font-medium">
              <mark>My part:</mark> {professorOS.role}
            </p>
            <p className="mt-2 text-muted">{professorOS.status}</p>
          </div>
          <div className="flex flex-col gap-6 lg:pt-2">
            <ul className="grid grid-cols-2 gap-x-6 border-t border-ink/15">
              {professorOS.features.map((feature) => (
                <li key={feature} className="border-b border-ink/15 py-2.5 font-medium">
                  {feature}
                </li>
              ))}
            </ul>
            <Stack items={professorOS.stack} />
            <ProjectLinks project={professorOS} />
          </div>
        </article>

        <article className="rise mt-20 grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
          <figure className="field overflow-hidden rounded-2xl pl-6 pt-6 sm:pl-10 sm:pt-10">
            <img
              src={clinicShot}
              srcSet={`${clinicShotSmall} 800w, ${clinicShot} 1440w`}
              sizes="(min-width: 1280px) 660px, (min-width: 1024px) 55vw, 90vw"
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
              alt="Clinic Management System appointments page with sample data: a searchable schedule showing each patient, time, doctor and status"
              className="h-auto w-full rounded-tl-xl shadow-2xl"
            />
          </figure>
          <div className="flex flex-col gap-5">
            <div>
              <ProjectHeading project={clinic} />
              <p className="mt-3 max-w-prose text-muted">{clinic.summary}</p>
            </div>
            <FeatureList items={clinic.features} />
            <Stack items={clinic.stack} />
            <ProjectLinks project={clinic} />
          </div>
        </article>

        <div className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2">
          <MediumProject project={projects['resume-ranker']} visual={<TermMatrix />} />
          <MediumProject
            project={projects['paradise-nursery']}
            visual={
              <figure className="field h-full overflow-hidden rounded-2xl pl-6 pt-6 sm:pl-10 sm:pt-10">
                <img
                  src={nursery}
                  srcSet={`${nurserySmall} 720w, ${nursery} 1280w`}
                  sizes="(min-width: 768px) 560px, 90vw"
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  alt="Paradise Nursery catalogue showing four indoor plants with prices, Add to Cart buttons and two items in the cart"
                  className="h-full w-full rounded-tl-xl object-cover object-left-top shadow-2xl"
                />
              </figure>
            }
          />
        </div>

        <div className="mt-16 grid gap-x-12 gap-y-4 border-t border-ink/15 pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h3 className="text-xl font-bold tracking-tight">
              {emotion.name} <span className="font-medium text-petrol">{emotion.kind}</span>
            </h3>
            <p className="mt-2 max-w-prose text-muted">{emotion.summary}</p>
          </div>
          <ProjectLinks project={emotion} />
        </div>

        <p className="mt-10 text-lede">
          <a href={person.github} className="link">
            See everything on GitHub
          </a>
        </p>
      </div>
    </section>
  );
}
