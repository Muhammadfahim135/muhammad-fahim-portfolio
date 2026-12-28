import { useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { cvLines, rolePresets } from '../content';
import { buildCorpus, highlight, missingTech, rank } from '../lib/tfidf';

const corpus = buildCorpus(cvLines.map((line) => line.text));
const SHOWN = 3;

/** Lets the browser animate rows to their new positions where it can. */
function withTransition(update: () => void) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('startViewTransition' in document)) update();
  else document.startViewTransition(() => flushSync(update));
}

export function RoleMatcher() {
  const [text, setText] = useState(rolePresets[1].text);
  const matches = useMemo(() => rank(text, corpus).slice(0, SHOWN), [text]);
  const missing = useMemo(() => missingTech(text, corpus), [text]);
  const best = matches[0] && cvLines[matches[0].index];

  return (
    <section
      aria-labelledby="matcher-title"
      className="w-full max-w-[34rem] rounded-2xl bg-surface p-5 shadow-[0_24px_60px_-20px_rgb(4_12_22/0.6)] sm:p-6"
    >
      <h2 id="matcher-title" className="text-xl font-bold tracking-tight">
        Check a role against my CV
      </h2>
      <p className="mt-1 text-[0.9375rem] text-muted">Pick one, or paste a job description.</p>

      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Example roles">
        {rolePresets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            aria-pressed={text === preset.text}
            onClick={() => withTransition(() => setText(preset.text))}
            className="min-h-10 rounded-md border border-ink/20 px-3 text-sm font-semibold text-muted transition-colors hover:border-ink/50 hover:text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas"
          >
            {preset.label}
          </button>
        ))}
      </div>

      <label htmlFor="role-text" className="sr-only">
        Job description
      </label>
      <textarea
        id="role-text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={3}
        maxLength={6000}
        spellCheck={false}
        placeholder="Paste a job description"
        className="input mt-3 h-[8.25rem] resize-none text-[0.9375rem] leading-relaxed sm:h-auto"
      />

      <h3 className="mt-4 text-sm font-semibold text-muted">Closest lines in my CV</h3>
      <ol className="mt-1 min-h-[15.5rem] sm:min-h-[14rem]">
        {matches.map(({ index, score }) => {
          const line = cvLines[index];
          return (
            <li
              key={line.id}
              className="border-b border-ink/10 py-3 last:border-b-0"
              style={{ viewTransitionName: `match-${line.id}` } as React.CSSProperties}
            >
              <div className="flex items-center gap-3">
                <h4 className="min-w-0 flex-1 truncate text-sm font-semibold">{line.label}</h4>
                <span aria-hidden className="h-1.5 w-16 overflow-hidden rounded-full bg-ink/10 sm:w-24">
                  <span
                    className="bar block h-full rounded-full bg-petrol"
                    style={{ width: `${Math.max(score * 100, 4)}%` }}
                  />
                </span>
                <span className="w-9 text-right text-sm text-muted">
                  <span className="sr-only">Similarity </span>
                  {score.toFixed(2)}
                </span>
              </div>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                {highlight(line.text, text).map((segment, i) =>
                  segment.hit ? (
                    <mark key={i} className="hit text-ink">
                      {segment.text}
                    </mark>
                  ) : (
                    segment.text
                  ),
                )}
              </p>
            </li>
          );
        })}
        {matches.length === 0 && (
          <li className="py-6 text-muted">
            {text.trim()
              ? 'Nothing in my CV matches that text. Try naming the languages, frameworks or tools the role needs.'
              : 'Paste a job description to see which parts of my CV match it.'}
          </li>
        )}
      </ol>

      <p className="min-h-6 text-[0.9375rem]">
        {missing.length > 0 && (
          <>
            <span className="text-muted">In this role but not on my CV: </span>
            <span className="font-semibold">{missing.join(', ')}</span>
          </>
        )}
      </p>
      <p className="mt-3 border-t border-ink/10 pt-3 text-sm text-subtle">
        Ranked with TF-IDF, the technique behind ResumeRanker. It runs in your browser and nothing is sent.
      </p>
      <p role="status" className="sr-only">
        {best ? `Closest match: ${best.label}` : 'No matches'}
      </p>
    </section>
  );
}
