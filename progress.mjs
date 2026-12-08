const prefix = 'gerami.spirometry.progress.v2.';
const legacyKeys = { lesson:'gerami.spirometry.learn.v1', case:'gerami.spirometry.cases.v1' };
const recordKey = (kind, id) => prefix + kind + '.' + id;

export function isProgressKey(key) {
  return key === null || key?.startsWith(prefix) || Object.values(legacyKeys).includes(key);
}

export function createProgressStore(storage) {
  const localChanges = new Map();

  function read(key) {
    if (localChanges.has(key)) return localChanges.get(key);
    try { return storage?.getItem(key) ?? null; }
    catch { return null; }
  }

  function write(key, value) {
    try {
      if (storage) {
        storage.setItem(key, value);
        localChanges.delete(key);
        return;
      }
    } catch { /* Keep writes available for the current page if storage is blocked. */ }
    localChanges.set(key, value);
  }

  function readLegacy(kind) {
    try { return JSON.parse(read(legacyKeys[kind])); }
    catch { return null; }
  }

  function lessonComplete(id, legacy = readLegacy('lesson')) {
    return read(recordKey('lesson', id)) === '1' || (Array.isArray(legacy) && legacy.includes(id));
  }

  function caseStep(id, maxStep) {
    const saved = read(recordKey('case', id));
    // Zero is a saved restart. It supersedes any progress in the older snapshot.
    const step = saved === null ? readLegacy('case')?.[id] : Number(saved);
    return Number.isInteger(step) && step > 0 && step <= maxStep ? step : 0;
  }

  return {
    completedLessons(ids) {
      const legacy = readLegacy('lesson');
      return new Set(ids.filter(id => lessonComplete(id, legacy)));
    },
    completeLesson(id) { write(recordKey('lesson', id), '1'); },
    caseStep,
    advanceCase(id, step, maxStep) {
      const next = Math.max(caseStep(id, maxStep), Math.min(step, maxStep));
      write(recordKey('case', id), String(next));
      return next;
    },
    restartCase(id) { write(recordKey('case', id), '0'); },
  };
}
