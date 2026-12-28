import { ArrowUp } from 'lucide-react';
import { navLinks, person } from '../content';
import type { PageName } from './Header';

export function Footer({ page }: { page: PageName }) {
  const home = page === 'home' ? '' : '/';
  const elsewhere = [
    { href: person.github, label: 'GitHub' },
    { href: person.linkedin, label: 'LinkedIn' },
    { href: `mailto:${person.email}`, label: 'Email' },
  ];

  return (
    <footer className="no-print border-t border-ink/10">
      <div className="shell flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-lg font-bold tracking-tight">{person.name}</p>
          <p className="mt-1 text-muted">
            {person.title}, {person.focus}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-1 md:items-end">
          <ul className="-mx-2 flex flex-wrap">
            {[...navLinks.map((link) => ({ href: `${home}#${link.id}`, label: link.label })), { href: '/resume', label: 'Resume' }].map(
              (link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex min-h-11 items-center px-2 text-muted hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ),
            )}
          </ul>
          <ul className="-mx-2 flex flex-wrap items-center">
            {elsewhere.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="flex min-h-11 items-center px-2 text-muted hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#top" className="flex min-h-11 items-center gap-1.5 px-2 font-semibold hover:text-petrol">
                Back to top
                <ArrowUp aria-hidden className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
