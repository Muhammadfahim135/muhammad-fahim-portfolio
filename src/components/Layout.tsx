import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header, type PageName } from './Header';

export function Layout({ page, children }: { page: PageName; children: ReactNode }) {
  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        Skip to content
      </a>
      <Header page={page} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer page={page} />
    </div>
  );
}
