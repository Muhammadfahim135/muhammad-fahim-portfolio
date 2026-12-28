import { StrictMode, type ReactElement } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/schibsted-grotesk';
import '../index.css';

/** Hydrates the prerendered page in production and renders from scratch in development. */
export function mount(page: ReactElement) {
  const root = document.getElementById('root')!;
  const app = <StrictMode>{page}</StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
