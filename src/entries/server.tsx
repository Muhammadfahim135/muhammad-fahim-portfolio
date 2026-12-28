import { StrictMode, type ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ResumePage } from '../pages/ResumePage';

const pages: Record<string, ReactElement> = {
  home: <HomePage />,
  resume: <ResumePage />,
  'not-found': <NotFoundPage />,
};

export function render(page: string): string {
  return renderToString(<StrictMode>{pages[page]}</StrictMode>);
}
