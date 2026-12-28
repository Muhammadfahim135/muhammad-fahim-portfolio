import { Award } from 'lucide-react';
import { roles, type Certificate } from '../content';
import { Section } from './Section';

export function Experience({ onOpenCertificate }: { onOpenCertificate: (id: Certificate['id']) => void }) {
  return (
    <Section id="experience" title="Experience" className="bg-sunk">
      <ol className="border-l-2 border-ink/15">
        {roles.map((role) => (
          <li key={role.id} className="relative pb-14 pl-7 last:pb-0 sm:pl-10">
            <span aria-hidden className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-mark ring-4 ring-sunk" />
            <p className="font-medium text-muted">{role.period}</p>
            <h3 className="mt-1 text-title font-bold">{role.title}</h3>
            <p className="mt-1 text-lg">
              <span className="font-semibold">{role.company}</span>
              <span className="text-muted">, {role.context}</span>
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-mark px-3 py-1.5 font-semibold text-on-mark">
              <Award aria-hidden className="h-4 w-4" />
              {role.award}
            </p>
            <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-lede text-muted marker:text-ink/40">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <button type="button" onClick={() => onOpenCertificate(role.certificate)} className="link mt-3 min-h-11">
              View certificate<span className="sr-only"> from {role.company}</span>
            </button>
          </li>
        ))}
      </ol>
    </Section>
  );
}
