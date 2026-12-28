import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cvLines, rolePresets } from '../content.ts';
import { buildCorpus, highlight, missingTech, rank, tokenize } from './tfidf.ts';

const terms = (text: string) => tokenize(text).map((token) => token.term);
const corpus = buildCorpus(cvLines.map((line) => line.text));
const top = (query: string) => rank(query, corpus).map((match) => cvLines[match.index].id);

test('different spellings become the same term', () => {
  assert.deepEqual(terms('React ReactJS React.js'), ['react', 'react', 'react']);
  assert.deepEqual(terms('front-end Front End frontend'), ['frontend', 'frontend', 'frontend']);
  assert.deepEqual(terms('Postgres and PostgreSQL'), ['postgresql', 'postgresql']);
  assert.deepEqual(terms('Express and Express.js'), ['express', 'express']);
  assert.deepEqual(terms('RESTful APIs, REST API'), ['rest', 'api', 'rest', 'api']);
  assert.deepEqual(terms('C++, C# and .NET'), ['c++', 'c#', '.net']);
});

test('names inside longer words are left alone', () => {
  assert.deepEqual(terms('JavaScript'), ['javascript']);
  assert.ok(!terms('reactive nodes').includes('react'));
  assert.ok(!terms('Take a rest').includes('api'));
  assert.deepEqual(terms('Redis CSS analysis'), ['redis', 'css', 'analysis']);
});

test('vectors are L2-normalised and weights follow smoothed IDF', () => {
  const small = buildCorpus(['python flutter', 'python redis']);
  assert.equal(small.idf.get('python'), 1);
  assert.equal(small.idf.get('redis'), Math.log(3 / 2) + 1);
  for (const vector of small.vectors) {
    const length = Math.hypot(...vector.values());
    assert.ok(Math.abs(length - 1) < 1e-9);
  }
});

test('a line compared with itself scores 1', () => {
  const [best] = rank(cvLines[0].text, corpus);
  assert.equal(best.index, 0);
  assert.ok(Math.abs(best.score - 1) < 1e-9);
});

test('each preset role ranks the expected part of the CV first', () => {
  const expected: Record<string, string> = {
    frontend: 'skills-frontend',
    react: 'skills-frontend',
    'full-stack': 'skills-backend',
    python: 'skills-ai',
  };
  for (const preset of rolePresets) {
    assert.equal(top(preset.text)[0], expected[preset.id], preset.id);
    assert.ok(top(preset.text).length >= 3, `${preset.id} should fill the list`);
  }
});

test('gaps are reported only for technologies the CV does not mention', () => {
  assert.deepEqual(missingTech('React, Docker, AWS and Python', corpus), ['Docker', 'AWS']);
  assert.deepEqual(missingTech('TypeScript and PostgreSQL', corpus), []);
  assert.deepEqual(missingTech('Kubernetes, Jenkins, CI/CD, C# and .NET', corpus), ['Kubernetes', 'Jenkins', 'CI/CD', 'C#', '.NET']);
  assert.deepEqual(missingTech('express ideas clearly in a swift team', corpus), []);
  assert.deepEqual(missingTech('Spring and Swift', corpus), ['Spring', 'Swift']);
  assert.deepEqual(missingTech('Express', corpus), []);
});

test('empty or unrelated text gives no matches', () => {
  assert.deepEqual(rank('', corpus), []);
  assert.deepEqual(rank('pastry chef, croissants', corpus), []);
});

test('highlighting never changes the text', () => {
  for (const line of cvLines) {
    const segments = highlight(line.text, rolePresets[2].text);
    assert.equal(segments.map((segment) => segment.text).join(''), line.text);
  }
  assert.deepEqual(
    highlight('Node.js, REST APIs', 'node').filter((segment) => segment.hit),
    [{ text: 'Node.js', hit: true }],
  );
  assert.deepEqual(highlight('Uses REST APIs', 'REST API'), [
    { text: 'Uses ', hit: false },
    { text: 'REST APIs', hit: true },
  ]);
});
