import { cvLines } from '../../content';
import { buildCorpus } from '../../lib/tfidf';

const corpus = buildCorpus(cvLines.map((line) => line.text));

const columns = [
  { term: 'react', label: 'React' },
  { term: 'python', label: 'Python' },
  { term: 'fastapi', label: 'FastAPI' },
  { term: 'nlp', label: 'NLP' },
  { term: 'tf-idf', label: 'TF-IDF' },
];

const rows = [
  { id: 'skills-frontend', label: 'Frontend' },
  { id: 'skills-backend', label: 'Backend' },
  { id: 'skills-ai', label: 'AI / Data' },
  { id: 'professor-os', label: 'ProfessorOS' },
  { id: 'resume-ranker', label: 'ResumeRanker' },
].map((row) => {
  const vector = corpus.vectors[cvLines.findIndex((line) => line.id === row.id)];
  return { ...row, weights: columns.map(({ term }) => vector.get(term) ?? 0) };
});

const strongest = Math.max(...rows.flatMap((row) => row.weights));

/** Real TF-IDF weights, computed by the same code as the role matcher. */
export function TermMatrix() {
  return (
    <figure className="field flex h-full flex-col justify-center rounded-2xl px-3 py-5 sm:px-8 sm:py-7">
      <figcaption className="mb-4 text-sm font-semibold text-white sm:text-base">
        TF-IDF weights for lines of my own CV
      </figcaption>
      <table className="w-full table-fixed border-separate border-spacing-[3px] text-[0.6875rem] text-white sm:text-sm">
        <caption className="sr-only">TF-IDF weight of five terms in five parts of the CV</caption>
        <thead>
          <tr>
            <td className="w-[26%]" />
            {columns.map((column) => (
              <th key={column.term} scope="col" className="pb-1.5 font-semibold">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row" className="pr-1.5 text-right font-semibold">
                {row.label}
              </th>
              {row.weights.map((weight, i) => {
                const strength = weight / strongest;
                return (
                  <td
                    key={columns[i].term}
                    title={`${columns[i].label} in ${row.label}: ${weight.toFixed(2)}`}
                    className="h-10 rounded text-center font-semibold sm:h-12"
                    style={{
                      backgroundColor: weight ? `rgb(255 196 71 / ${0.3 + strength * 0.7})` : 'rgb(8 20 34 / 0.55)',
                      color: strength > 0.45 ? 'rgb(13 24 38)' : 'white',
                    }}
                  >
                    {weight ? weight.toFixed(2) : <span className="sr-only">0</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
