/**
 * TF-IDF ranking, written without dependencies so it can run on the page.
 * Uses the same defaults as scikit-learn's TfidfVectorizer: smoothed IDF,
 * ln((1 + n) / (1 + df)) + 1, and L2-normalised vectors, so the dot product
 * of two vectors is their cosine similarity.
 */

export interface Token {
  term: string;
  start: number;
  end: number;
}

export interface Corpus {
  vectors: Map<string, number>[];
  idf: Map<string, number>;
}

export interface Match {
  index: number;
  score: number;
}

export interface Segment {
  text: string;
  hit: boolean;
}

/** Spellings that should count as the same term. Longest phrases first. */
const PHRASES: [RegExp, string][] = [
  [/natural language processing/, 'nlp'],
  [/amazon web services/, 'aws'],
  [/tailwind[\s-]?css|tailwind/, 'tailwind css'],
  [/framer[\s-]motion/, 'framer motion'],
  [/react[\s-]native/, 'react native'],
  [/scikit[\s-]?learn|sklearn/, 'scikit-learn'],
  [/front[\s-]?end/, 'frontend'],
  [/back[\s-]?end/, 'backend'],
  [/full[\s-]?stack/, 'full stack'],
  [/tf[\s-]?idf/, 'tf-idf'],
  [/ci\s?\/\s?cd/, 'ci/cd'],
  [/react(?:\.js|js)?/, 'react'],
  [/next(?:\.js|js)/, 'next.js'],
  [/node(?:\.js|js)?/, 'node.js'],
  [/express(?:\.js|js)/, 'express'],
  [/postgres(?:ql)?/, 'postgresql'],
  [/rest(?:ful)?(?=[\s-]+(?:apis?|based|backends?|services?))/, 'rest'],
  [/apis?/, 'api'],
  [/html5?/, 'html'],
  [/css3?/, 'css'],
  [/fast[\s-]?api/, 'fastapi'],
  [/c\+\+|c#|\.net/, ''],
];

/** Words that carry no signal in a job description. */
const STOPWORDS = new Set(
  (
    'a an and are as at be both but by can do for from has have how i in into is it its of on or our ' +
    'other plus so some that the their them they this to up us use used using via we what who will with ' +
    'work working you your year years ability add also based build building built bachelor candidate ' +
    'computer consume data degree design develop developer developers development engineer engineering ' +
    'experience expected feature features good great help including job join junior knowledge looking must ' +
    'nice new part program received responsible role science senior seeking serve served skill skills ' +
    'software strong team technical through time tools university'
  ).split(' '),
);

const TOKEN = new RegExp(
  `(?<![a-z0-9])(?:${PHRASES.map(([re]) => re.source).join('|')})(?![a-z0-9])|[a-z0-9]+`,
  'g',
);

/** Plural to singular, leaving words such as "css", "redis" and "analysis" alone. */
function singular(word: string): string {
  return /[^sui]s$/.test(word) && word.length > 3 ? word.slice(0, -1) : word;
}

function canonical(raw: string): string {
  for (const [re, term] of PHRASES) {
    if (new RegExp(`^(?:${re.source})$`).test(raw)) return term || raw;
  }
  // The "rest" rule needs lookahead, so it cannot match in isolation.
  return raw === 'restful' ? 'rest' : singular(raw);
}

/** Technologies worth naming when a role asks for them and the CV does not. */
const KNOWN_TECH = new Map<string, string>(
  [
    'Angular', 'Ansible', 'AWS', 'Azure', 'Bootstrap', 'C#', 'C++', 'CI/CD', 'Cypress', 'Django', 'Docker',
    'Elasticsearch', 'Express', 'Figma', 'Flask', 'GCP', 'Golang', 'GraphQL', 'Jenkins', 'Jest', 'jQuery',
    'Kafka', 'Kotlin', 'Kubernetes', 'LangChain', 'Laravel', 'Linux', 'MongoDB', 'NestJS', '.NET', 'PHP',
    'Playwright', 'Prisma', 'PyTorch', 'RabbitMQ', 'React Native', 'Redux', 'Ruby', 'Rust', 'Sass', 'Spring',
    'Storybook', 'Supabase', 'Svelte', 'Swift', 'TensorFlow', 'Terraform', 'Vite', 'Vue', 'Webpack',
  ].map((name) => [canonical(name.toLowerCase()), name]),
);

/** Everyday words too, so these only count when capitalised. */
const AMBIGUOUS = new Set(['Express', 'Ruby', 'Rust', 'Spring', 'Swift']);

export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  for (const match of text.toLowerCase().matchAll(TOKEN)) {
    const term = canonical(match[0]);
    if (STOPWORDS.has(term) || STOPWORDS.has(match[0])) continue;
    tokens.push({ term, start: match.index, end: match.index + match[0].length });
  }
  return tokens;
}

function countTerms(text: string): Map<string, number> {
  const counts = new Map<string, number>();
  for (const { term } of tokenize(text)) counts.set(term, (counts.get(term) ?? 0) + 1);
  return counts;
}

function vectorize(text: string, idf: Map<string, number>): Map<string, number> {
  const vector = new Map<string, number>();
  let sumOfSquares = 0;
  for (const [term, count] of countTerms(text)) {
    const weight = count * (idf.get(term) ?? 0);
    if (weight === 0) continue;
    vector.set(term, weight);
    sumOfSquares += weight * weight;
  }
  const norm = Math.sqrt(sumOfSquares);
  for (const [term, weight] of vector) vector.set(term, weight / norm);
  return vector;
}

export function buildCorpus(documents: string[]): Corpus {
  const documentFrequency = new Map<string, number>();
  for (const text of documents) {
    for (const term of countTerms(text).keys()) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  for (const [term, df] of documentFrequency) {
    idf.set(term, Math.log((1 + documents.length) / (1 + df)) + 1);
  }
  return { idf, vectors: documents.map((text) => vectorize(text, idf)) };
}

/** Documents that share at least one term with the query, best match first. */
export function rank(query: string, corpus: Corpus): Match[] {
  const queryVector = vectorize(query, corpus.idf);
  return corpus.vectors
    .map((vector, index) => {
      let score = 0;
      for (const [term, weight] of queryVector) score += weight * (vector.get(term) ?? 0);
      return { index, score };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index);
}

/** Splits text so the terms it shares with the query can be marked. */
export function highlight(text: string, query: string): Segment[] {
  const wanted = new Set(tokenize(query).map((token) => token.term));
  const segments: Segment[] = [];
  let cursor = 0;
  for (const { term, start, end } of tokenize(text)) {
    if (!wanted.has(term)) continue;
    const gap = text.slice(cursor, start);
    const previous = segments.at(-1);
    if (previous?.hit && gap.trim() === '') {
      // "REST" and "APIs" side by side read as one highlight.
      previous.text += text.slice(cursor, end);
    } else {
      if (gap) segments.push({ text: gap, hit: false });
      segments.push({ text: text.slice(start, end), hit: true });
    }
    cursor = end;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), hit: false });
  return segments;
}

/** Technologies the query names that never appear in the corpus. */
export function missingTech(query: string, corpus: Corpus): string[] {
  const missing = new Set<string>();
  for (const { term, start } of tokenize(query)) {
    const name = KNOWN_TECH.get(term);
    if (!name || corpus.idf.has(term)) continue;
    if (AMBIGUOUS.has(name) && query[start] !== name[0]) continue;
    missing.add(name);
  }
  return [...missing];
}
