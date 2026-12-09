import test from 'node:test';
import assert from 'node:assert/strict';
import { workshops, parseClinicalNumber, workshopAppendix } from '../workshop.mjs';
import { calculationMatches, createProgressStore } from '../progress.mjs';
import { cases, caseMistakes as faMistakes } from '../cases.mjs';
import { caseMistakes as enMistakes } from '../cases.en.mjs';
import { references } from '../curriculum.mjs';

function bilingual(value) {
  assert.ok(value.fa.trim());
  assert.ok(value.en.trim());
  assert.doesNotMatch(value.en, /\p{Script=Arabic}/u);
}

test('every report and clinical choice is available in both languages and has a reference', () => {
  assert.equal(new Set(workshops.map(item => item.id)).size, workshops.length);
  for (const item of workshops) {
    for (const ref of item.refs) assert.ok(references[ref][1].startsWith('https://'));
    [item.title, item.patient, item.takeaway, ...item.report.columns].forEach(bilingual);
    for (const row of item.report.rows) {
      assert.equal(row.length, item.report.columns.length);
      row.forEach(bilingual);
    }
    assert.ok(item.steps.some(step => step.calculation));
    for (const step of item.steps) {
      [step.title, step.prompt].forEach(bilingual);
      if (step.update) bilingual(step.update);
      assert.ok(step.choices[step.correct]);
      for (const lang of ['fa', 'en']) assert.equal(new Set(step.choices.map(c => c.why[lang])).size, step.choices.length);
      for (const choice of step.choices) [choice.text, choice.why].forEach(bilingual);
      if (step.calculation) {
        const { label, unit, answer, tolerance, hint, solution } = step.calculation;
        [label, unit, hint, solution].forEach(bilingual);
        assert.ok(Number.isFinite(answer) && Number.isFinite(tolerance) && tolerance >= 0);
      }
    }
  }
});

test('every wrong short-case answer has distinct, aligned Persian and English feedback', () => {
  for (const [locale, mistakes] of [['fa', faMistakes], ['en', enMistakes]]) {
    for (const item of cases) {
      item.questions.forEach(([, choices, correct], index) => {
        const reasons = mistakes[item.id][index];
        assert.equal(reasons.length, choices.length);
        assert.equal(reasons[correct], null);
        const errors = reasons.filter((_, option) => option !== correct);
        assert.equal(new Set(errors).size, errors.length);
        for (const reason of errors) {
          assert.ok(reason.trim());
          if (locale === 'fa') assert.match(reason, /\p{Script=Arabic}/u);
          else assert.doesNotMatch(reason, /\p{Script=Arabic}/u);
        }
      });
    }
  }
});

test('numeric entry accepts local numerals and rejects partial, empty or non-finite input', () => {
  for (const entry of ['۱۴٫۴','١٤٫٤','14,4',' 14.4 ']) assert.equal(parseClinicalNumber(entry), 14.4);
  for (const entry of ['', '۱۴٫۴ پاسخ', '1e100', 'Infinity', '1.2.3', '14%']) assert.equal(parseClinicalNumber(entry), null);
  assert.ok(calculationMatches({answer:14.4, tolerance:0.1}, 14.3));
  assert.equal(calculationMatches({answer:14.4, tolerance:0.1}, 14.1), false);
});

test('progress locks decisions behind calculations, resumes both kinds of errors and restarts one report', () => {
  const values = new Map();
  const storage = { getItem:key => values.get(key), setItem:(key, value) => values.set(key, value) };
  const writer = createProgressStore(storage);
  const reader = createProgressStore(storage);
  const item = workshops.find(scenario => scenario.steps[0].calculation);
  const step = item.steps[0];
  const incorrect = (step.correct + 1) % step.choices.length;
  assert.equal(writer.updateWorkshop(item, 0, 'choose', step.correct).records.length, 0);
  writer.updateWorkshop(item, 0, 'calculate', -10);
  assert.equal(reader.workshopRecord(item).records[0].calculation, -10);
  writer.updateWorkshop(item, 0, 'calculate', step.calculation.answer);
  writer.updateWorkshop(item, 0, 'choose', incorrect);
  assert.equal(reader.updateWorkshop(item, 0, 'advance').step, 0);
  writer.updateWorkshop(item, 0, 'choose', step.correct);
  assert.equal(reader.updateWorkshop(item, 0, 'advance').step, 1);
  assert.equal(writer.updateWorkshop(item, 0, 'choose', incorrect).step, 1);
  const record = reader.workshopRecord(item).records[0];
  assert.equal(record.missedCalculation, -10);
  assert.deepEqual(record.attempts, [incorrect, step.correct]);
  writer.restartWorkshop(item.id);
  assert.equal(reader.workshopRecord(item).step, 0);
  assert.deepEqual(reader.workshopRecord(item).records, []);
});

test('worked notebook derives answers from the same cases and isolates Persian equations', () => {
  for (const locale of ['en', 'fa']) {
    const { html } = workshopAppendix(locale, () => '');
    assert.equal((html.match(/class="workbook-case"/g) ?? []).length, workshops.length);
    for (const item of workshops) assert.ok(html.includes('href="#workshop/' + item.id + '"'));
    if (locale === 'fa') assert.match(html, /<bdi dir="ltr">[^<]*÷[^<]*<\/bdi>/);
  }
});
