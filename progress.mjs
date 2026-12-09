const prefix = 'gerami.spirometry.progress.v2.';
const legacyKeys = { lesson:'gerami.spirometry.learn.v1', case:'gerami.spirometry.cases.v1' };
const recordKey = (kind, id) => prefix + kind + '.' + id;

export function isProgressKey(key) {
  return key === null || key?.startsWith(prefix) || Object.values(legacyKeys).includes(key);
}

export function isWorkshopProgressKey(key, id) {
  return key === null || (id ? key === recordKey('workshop', id) : key?.startsWith(recordKey('workshop', '')));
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

  function workshopRecord(item) {
    let saved;
    try { saved = JSON.parse(read(recordKey('workshop', item.id))); }
    catch { /* Start a fresh exercise if this record is unreadable. */ }
    const records = [];
    for (const [index, step] of item.steps.entries()) {
      const raw = saved?.[index];
      if (!raw || typeof raw !== 'object') break;
      const calculation = typeof raw.calculation === 'number' && Number.isFinite(raw.calculation)
        ? raw.calculation : null;
      const ready = !step.calculation || calculationMatches(step.calculation, calculation);
      const attempts = ready && Array.isArray(raw.attempts) ? [...new Set(raw.attempts.filter(
        option => Number.isInteger(option) && option >= 0 && option < step.choices.length,
      ))] : [];
      const advanced = raw.advanced === true && attempts.at(-1) === step.correct;
      const missedCalculation = step.calculation && Number.isFinite(raw.missedCalculation) &&
        !calculationMatches(step.calculation, raw.missedCalculation) ? raw.missedCalculation : null;
      records.push({ calculation, missedCalculation, attempts, advanced });
      if (!advanced) break;
    }
    const step = records.filter(record => record.advanced).length;
    return { records, step };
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
    workshopRecord,
    updateWorkshop(item, index, action, value) {
      const state = workshopRecord(item);
      const step = item.steps[index];
      if (state.step !== index || !step) return state;
      const current = state.records[index] ?? { calculation:null, attempts:[], advanced:false };
      if (action === 'calculate' && step.calculation && Number.isFinite(value) &&
          !calculationMatches(step.calculation, current.calculation)) {
        current.calculation = value;
        if (!calculationMatches(step.calculation, value)) current.missedCalculation = value;
      } else if (action === 'choose' && Number.isInteger(value) && step.choices[value] &&
                 (!step.calculation || calculationMatches(step.calculation, current.calculation))) {
        current.attempts = current.attempts.filter(option => option !== value).concat(value);
      } else if (action === 'advance' && current.attempts.at(-1) === step.correct) {
        current.advanced = true;
      } else return state;
      state.records[index] = current;
      write(recordKey('workshop', item.id), JSON.stringify(state.records));
      return workshopRecord(item);
    },
    restartWorkshop(id) { write(recordKey('workshop', id), '[]'); },
  };
}

export function calculationMatches(calculation, value) {
  return Number.isFinite(value) &&
    Math.abs(value - calculation.answer) <= calculation.tolerance + Number.EPSILON * Math.max(1, Math.abs(value));
}
