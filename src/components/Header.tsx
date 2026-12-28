import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { CV_PDF, navLinks, person } from '../content';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';

export type PageName = 'home' | 'resume' | 'not-found';

const sectionIds = navLinks.map((link) => link.id);

export function Header({ page }: { page: PageName }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const { dark, toggle } = useTheme();
  const home = page === 'home' ? '' : '/';

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const links = [
    ...navLinks.map((link) => ({
      href: `${home}#${link.id}`,
      label: link.label,
      current: active === link.id ? ('location' as const) : undefined,
    })),
    { href: '/resume', label: 'Resume', current: page === 'resume' ? ('page' as const) : undefined },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-ink/10 bg-canvas/90 backdrop-blur-md">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <a href={page === 'home' ? '#top' : '/'} className="flex min-h-11 items-center whitespace-nowrap text-lg font-bold tracking-tight">
          {person.name}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={link.current}
                  className="group flex min-h-11 items-center px-2 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink aria-[current]:text-ink xl:px-3"
                >
                  <span className="border-b-2 border-transparent py-0.5 transition-colors group-aria-[current]:border-mark">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <button type="button" onClick={toggle} aria-pressed={dark} aria-label="Dark theme" className="icon-btn">
            <Sun aria-hidden className="hidden h-5 w-5 dark:block" />
            <Moon aria-hidden className="h-5 w-5 dark:hidden" />
          </button>
          <a href={CV_PDF} download className="btn btn-outline hidden px-4 sm:inline-flex">
            <Download aria-hidden className="h-4 w-4" />
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            className="icon-btn text-ink lg:hidden"
          >
            {open ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink/10 bg-canvas lg:hidden"
      >
        <ul className="shell py-3">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={link.current}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center text-xl font-semibold tracking-tight text-muted aria-[current]:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pb-2 pt-3 sm:hidden">
            <a href={CV_PDF} download onClick={() => setOpen(false)} className="btn btn-primary w-full">
              <Download aria-hidden className="h-4 w-4" />
              Download CV
            </a>
          </li>
        </ul>
      </nav>
      <span aria-hidden className="progress absolute inset-x-0 -bottom-px h-0.5 bg-mark" />
    </header>
  );
}
