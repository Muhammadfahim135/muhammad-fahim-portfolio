import { useState } from 'react';
import { projects, skillGroups } from '../content';
import { tokenize } from '../lib/tfidf';
import { Section } from './Section';

const terms = (text: string) => tokenize(text).map((token) => token.term);

const filters = [
  projects['professor-os'],
  projects.clinic,
  projects['resume-ranker'],
  projects['paradise-nursery'],
].map((project) => ({
  id: project.id,
  name: project.name,
  terms: new Set(project.stack.flatMap(terms)),
}));

export function Skills() {
  const [selected, setSelected] = useState<string | null>(null);
  const filter = filters.find((item) => item.id === selected);
  const isUsed = (skill: string) => Boolean(filter && terms(skill).every((term) => filter.terms.has(term)));

  return (
    <Section
      id="skills"
      title="Technical skills"
      intro={
        <>
          <p id="skill-filter-label">Pick a project to see which of these it uses.</p>
          <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-labelledby="skill-filter-label">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected === item.id}
                onClick={() => setSelected(selected === item.id ? null : item.id)}
                className="min-h-11 rounded-md border border-ink/20 px-3.5 text-[0.9375rem] font-semibold transition-colors hover:border-ink/50 hover:text-ink aria-pressed:border-mark aria-pressed:bg-mark aria-pressed:text-on-mark"
              >
                {item.name}
              </button>
            ))}
          </div>
        </>
      }
    >
      <dl className="border-t border-ink/15">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="grid gap-x-8 gap-y-2 border-b border-ink/15 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline"
          >
            <dt className="font-medium text-muted">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xl font-semibold tracking-tight sm:text-2xl">
                {group.skills.map((skill) => (
                  <li key={skill} className={`transition-opacity ${filter && !isUsed(skill) ? 'opacity-60' : ''}`}>
                    {isUsed(skill) ? <mark className="hit">{skill}</mark> : skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
