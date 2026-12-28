import { ArrowDown, Download, Github, Linkedin } from 'lucide-react';
import { CV_PDF, person } from '../content';
import { RoleMatcher } from './RoleMatcher';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pl-[max(2rem,calc((100%-1220px)/2+2rem))] xl:grid-cols-[minmax(0,10fr)_minmax(0,11fr)]"
    >
      <div className="flex flex-col justify-center px-5 pb-12 pt-12 sm:px-8 lg:px-0 lg:py-16 lg:pr-12">
        <div className="[container-type:inline-size]">
          <h1 id="hero-title" className="text-name font-extrabold">
            Muhammad <br />
            Fahim
          </h1>
        </div>
        <p className="mt-6 text-title font-semibold">
          {person.title}
          <span className="block text-petrol">{person.focus}</span>
        </p>
        <p className="mt-5 max-w-[33rem] text-lede text-muted">
          I build web interfaces with React, Next.js and TypeScript, backed by working knowledge of Python and REST
          APIs. Open to junior frontend and full stack roles.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            View my projects
            <ArrowDown aria-hidden className="h-4 w-4" />
          </a>
          <a href={CV_PDF} download className="btn btn-outline">
            <Download aria-hidden className="h-4 w-4" />
            Download CV
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact me
          </a>
        </div>

        <ul className="-ml-2 mt-5 flex flex-wrap">
          <li>
            <a href={person.github} className="flex min-h-11 items-center gap-2 px-2 font-semibold text-muted hover:text-ink">
              <Github aria-hidden className="h-5 w-5" />
              GitHub
            </a>
          </li>
          <li>
            <a href={person.linkedin} className="flex min-h-11 items-center gap-2 px-2 font-semibold text-muted hover:text-ink">
              <Linkedin aria-hidden className="h-5 w-5" />
              LinkedIn
            </a>
          </li>
        </ul>
      </div>

      <div className="field flex items-center overflow-hidden justify-center px-4 py-10 sm:px-10 lg:min-h-[calc(100dvh-4.5rem)] lg:rounded-bl-[2rem] lg:py-12">
        <div className="enter flex w-full justify-center">
          <RoleMatcher />
        </div>
      </div>
    </section>
  );
}
