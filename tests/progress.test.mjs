import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createProgressStore, isProgressKey } from '../progress.mjs';

function tabStorage(initial = {}) {
  const records = new Map(Object.entries(initial));
  return { getItem: key => records.get(key) ?? null, setItem: (key, value) => records.set(key, value) };
}

test('two pages write individual lesson and case records instead of stale snapshots', () => {
  const storage = tabStorage();
  const a = createProgressStore(storage);
  const b = createProgressStore(storage);
  a.completeLesson('volumes');
  b.completeLesson('maneuver');
  assert.deepEqual([...a.completedLessons(['volumes','maneuver'])], ['volumes','maneuver']);

  a.advanceCase('asthma', 2, 3);
  b.advanceCase('copd', 1, 3);
  b.advanceCase('asthma', 1, 3);
  assert.equal(a.caseStep('asthma', 3), 2);
  assert.equal(b.caseStep('copd', 3), 1);
});

test('legacy records are discoverable and an explicit restart overrides only that case', () => {
  const storage = tabStorage({
    'gerami.spirometry.learn.v1':'["volumes"]',
    'gerami.spirometry.cases.v1':'{"asthma":2,"copd":1}',
  });
  const a = createProgressStore(storage);
  assert.ok(a.completedLessons(['volumes']).has('volumes'));
  assert.equal(a.caseStep('asthma', 3), 2);
  a.restartCase('asthma');
  const b = createProgressStore(storage);
  assert.equal(b.caseStep('asthma', 3), 0);
  assert.equal(b.caseStep('copd', 3), 1);
  assert.equal(storage.getItem('gerami.spirometry.cases.v1'), '{"asthma":2,"copd":1}');
});

test('a malformed older value does not suppress valid progress of a different type', () => {
  const store = createProgressStore(tabStorage({
    'gerami.spirometry.learn.v1':'not JSON',
    'gerami.spirometry.cases.v1':'{"asthma":2}',
  }));
  assert.equal(store.completedLessons(['volumes']).size, 0);
  assert.equal(store.caseStep('asthma', 3), 2);
});

test('storage-denied sessions still update in memory', () => {
  const store = createProgressStore({
    getItem() { throw new Error('Storage disabled'); },
    setItem() { throw new Error('Storage disabled'); },
  });
  store.completeLesson('volumes');
  assert.ok(store.completedLessons(['volumes']).has('volumes'));
  store.advanceCase('asthma', 1, 3);
  assert.equal(store.caseStep('asthma', 3), 1);
  store.restartCase('asthma');
  assert.equal(store.caseStep('asthma', 3), 0);
});

test('unrelated browser storage events do not refresh progress', () => {
  assert.ok(isProgressKey(null));
  assert.ok(isProgressKey('gerami.spirometry.progress.v2.case.asthma'));
  assert.ok(isProgressKey('gerami.spirometry.learn.v1'));
  assert.equal(isProgressKey('gerami.spirometry.language'), false);
});
