import { test } from 'node:test';
import assert from 'node:assert/strict';
import { correctionDates, storyLastmod } from './lastmod.mjs';

test('a story is last modified on the latest of its date, update and correction', () => {
  const text = '---\ntitle: "X"\ndate: 2026-11-10\nupdated: 2026-11-30\n---\n\nBody';
  assert.equal(storyLastmod(text, undefined), '2026-11-30');
  assert.equal(storyLastmod(text, '2026-12-02'), '2026-12-02');
  assert.equal(storyLastmod('---\ndate: 2026-11-10\n---\n', undefined), '2026-11-10');
});

test('drafts and samples get no date', () => {
  assert.equal(storyLastmod('---\ndate: 2026-11-10\ndraft: true\n---\n', undefined), undefined);
});

test('corrections keep the newest date per article', () => {
  const yaml = `# log\n- id: a\n  date: 2026-11-09\n  article: one\n  what: "x"\n- id: b\n  date: 2026-11-20\n  article: one\n  what: "y"\n- id: c\n  date: 2026-11-12\n  article: two\n  what: "z"\n`;
  assert.deepEqual(correctionDates(yaml), { one: '2026-11-20', two: '2026-11-12' });
});
