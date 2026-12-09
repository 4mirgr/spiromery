import { workshops } from './workshop-cases.mjs';
import { escapeHtml } from './notebook.mjs';
import { calculationMatches } from './progress.mjs';
import { createTranslator } from './locale.mjs';

export { workshops };

export function parseClinicalNumber(input) {
  const normalized = input.trim().replace(/[۰-۹]/g, digit => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))
    .replace(/[٠-٩]/g, digit => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
    .replace(/[٫,]/g, '.').replace('−', '-');
  return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(normalized) && Number.isFinite(Number(normalized))
    ? Number(normalized) : null;
}

// Isolate equations as a whole so Persian text keeps the intended numerator and denominator order.
const ltrPhrases = /(\([A-Za-z][^()\p{Script=Arabic}]*\)|[\d۰-۹٠-٩]+(?:[.٫][\d۰-۹٠-٩]+)?(?:\s*[÷×≈=+−/]\s*[\d۰-۹٠-٩]+(?:[.٫][\d۰-۹٠-٩]+)?)+[%٪]?)/gu;
function localized(message, locale) {
  if (locale === 'en') return escapeHtml(message.en);
  return message.fa.split(ltrPhrases).map((part, i) => i % 2
    ? `<bdi dir="ltr">${escapeHtml(part)}</bdi>` : escapeHtml(part)).join('');
}
const number = (value, locale) => value.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US', { useGrouping:false });

export function workshopList(locale, progress) {
  const t = createTranslator(locale);
  const cards = workshops.map((item, index) => {
    const { step } = progress.workshopRecord(item);
    const status = step === item.steps.length ? t('reviewAnswer') : step ? t('resumeWorkshop') : t('openWorkshop');
    return `<a class="workshop-card" href="#workshop/${item.id}">
      <span class="workshop-number">${t('reportNumber', {index:number(index + 1, locale)})}</span>
      <h3>${localized(item.title, locale)}</h3><span class="card-link">${status}</span></a>`;
  }).join('');
  return `<section class="workshop-entry" aria-labelledby="workshop-title"><h2 id="workshop-title">${t('workshopTitle')}</h2>
    <p>${t('workshopDescription')}</p><div class="workshop-cards">${cards}</div></section>`;
}

function reportTable(item, locale, print = false) {
  const t = createTranslator(locale);
  const show = message => localized(message, locale);
  const table = `<table${print ? ' class="notebook-table"' : ''}>
    <caption>${t('workshopReport')}</caption>
    <thead><tr>${item.report.columns.map(cell => `<th scope="col">${show(cell)}</th>`).join('')}</tr></thead>
    <tbody>${item.report.rows.map(([measure, ...cells]) => `<tr><th scope="row">${show(measure)}</th>
      ${cells.map(cell => `<td><bdi>${show(cell)}</bdi></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return `<div class="table-wrap table-scroll" data-table-name="${t('workshopReport')}">${table}</div>
    <p class="workshop-table-hint">${t('reportScrollHint')}</p>`;
}

export function workshopAppendix(locale, sourceList) {
  const t = createTranslator(locale);
  const show = message => localized(message, locale);
  const title = t('workshopAppendix');
  const sections = workshops.map(item => `<section class="workbook-case">
    <h3>${show(item.title)}</h3><p>${show(item.patient)}</p>${reportTable(item, locale, true)}
    <ol>${item.steps.map(step => `<li><strong>${show(step.title)}</strong>
      ${step.update ? `<p>${show(step.update)}</p>` : ''}
      ${step.calculation ? `<p>${show(step.calculation.label)} ${show(step.calculation.solution)}</p>` : ''}
      <p>${show(step.prompt)}</p><p><strong>${show(step.choices[step.correct].text)}</strong>
      ${show(step.choices[step.correct].why)}</p></li>`).join('')}</ol>
    <p class="notebook-takeaway">${show(item.takeaway)}</p>
    ${item.reading ? `<p>${show(item.reading)}</p>` : ''}${sourceList(item.refs)}
    <div class="notebook-session-actions"><a class="btn" href="#workshop/${item.id}">${t('openWorkshop')}</a></div>
    </section>`).join('');
  return { title, html:`<article id="notebook-workshops" class="notebook-chapter" tabindex="-1">
    <header class="notebook-chapter-heading"><h2>${title}</h2><p>${t('workbookDescription')}</p></header>
    <div class="notebook-content">${sections}</div></article>` };
}

export function showWorkshop(main, item, locale, progress, sourceList) {
  const t = createTranslator(locale);
  const show = message => localized(message, locale);
  const total = item.steps.length;
  main.innerHTML = `<div class="page-head"><a class="back" href="#cases">${t('backToCases')}</a>
    <h1>${show(item.title)}</h1><p>${t('workshopTitle')} · ${t('fictionalCase')}</p></div>
    <button class="btn case-question-jump" type="button" data-focus-target="workshop-decision">${t('jumpToCaseStep')}</button>
    <div class="workshop-layout"><div class="stack">
      <section class="panel context workshop-patient"><h2>${t('history')}</h2><p>${show(item.patient)}</p></section>
      <section class="panel workshop-report">${reportTable(item, locale)}</section>
    </div><div class="stack"><section class="panel workshop-decision" id="workshop-decision"></section></div></div>`;
  const panel = main.querySelector('.workshop-decision');
  let state = progress.workshopRecord(item);

  function recap() {
    return `<div class="workshop-review"><h2 tabindex="-1">${t('reasoningReview')}</h2><p>${show(item.takeaway)}</p>
      ${item.steps.map((step, index) => {
        const mistakes = state.records[index].attempts.filter(option => option !== step.correct);
        const missed = state.records[index].missedCalculation;
        return `<details class="workshop-recap"${mistakes.length || missed !== null ? ' open' : ''}><summary>${show(step.title)}</summary>
          ${step.update ? `<p>${show(step.update)}</p>` : ''}<p>${show(step.prompt)}</p>
          ${missed !== null ? `<p>${t('earlierCalculation')} <bdi>${number(missed, locale)}</bdi> ${show(step.calculation.unit)}. ${show(step.calculation.hint)}</p>` : ''}
          ${step.calculation ? `<p>${show(step.calculation.solution)}</p>` : ''}
          <p><strong>${show(step.choices[step.correct].text)}</strong> ${show(step.choices[step.correct].why)}</p>
          ${mistakes.map(option => `<p><strong>${t('yourEarlierChoice')} ${show(step.choices[option].text)}</strong>
            ${show(step.choices[option].why)}</p>`).join('')}</details>`;
      }).join('')}
      <h3>${t('caseSources')}</h3>${item.reading ? `<p>${show(item.reading)}</p>` : ''}${sourceList(item.refs)}
      <div class="actions"><a class="btn primary" href="#cases">${t('allCases')}</a>
      <a class="btn" href="#notebook/workshops">${t('workshopAppendix')}</a>
      <button class="btn" type="button" data-workshop-restart>${t('restartCase')}</button></div></div>`;
  }

  function calculationForm(calc) {
    return `<form class="workshop-calculation" data-calculation novalidate>
      <label for="workshop-number">${show(calc.label)}</label>
      <div class="workshop-calc-controls"><input id="workshop-number" data-calculation-input dir="ltr"
        inputmode="decimal" type="text" autocomplete="off" maxlength="24" aria-describedby="calculation-unit calculation-feedback">
        <span id="calculation-unit">${show(calc.unit)}</span>
        <button class="btn" type="submit" data-check-calculation>${t('checkCalculation')}</button></div>
      <p id="calculation-feedback" role="status" data-calculation-feedback></p></form>`;
  }

  function renderDecision() {
    if (state.step === total) {
      panel.innerHTML = recap();
      return;
    }
    const step = item.steps[state.step];
    const updates = item.steps.slice(0, state.step + 1).filter(seen => seen.update);
    panel.innerHTML = `<ol class="workshop-progress" aria-label="${t('decisionProgress')}">
      ${item.steps.map((_, i) => `<li${i === state.step ? ' aria-current="step"' : i < state.step ? ' class="done"' : ''}>
        ${i < state.step ? '✓ ' : ''}${t('caseStage', {index:number(i+1, locale)})}</li>`).join('')}</ol>
      <h2 tabindex="-1">${show(step.title)}</h2>
      ${updates.length ? `<div class="workshop-update"><h3>${t('intervalFindings')}</h3>
        ${updates.map(seen => `<p>${show(seen.update)}</p>`).join('')}</div>` : ''}
      ${step.calculation ? calculationForm(step.calculation) : ''}
      <p class="prompt" id="workshop-prompt">${show(step.prompt)}</p>
      <div class="workshop-options" role="group" aria-labelledby="workshop-prompt">
        ${step.choices.map((choice, i) => `<button type="button" class="workshop-choice" aria-pressed="false"
          data-workshop-choice="${i}"><span>${show(choice.text)}</span></button>`).join('')}</div>
      <p class="workshop-feedback" role="status" hidden></p>
      <div class="actions"><button type="button" class="btn primary" data-workshop-next hidden>
        ${t(state.step + 1 === total ? 'caseSummary' : 'nextStage')}</button></div>`;
    refreshAnswers(true);
  }

  function refreshAnswers(restoreInput = false) {
    const step = item.steps[state.step];
    const record = state.records[state.step];
    const value = record?.calculation ?? null;
    const ready = !step.calculation || calculationMatches(step.calculation, value);
    if (step.calculation) {
      const input = panel.querySelector('[data-calculation-input]');
      if (restoreInput && value !== null) input.value = number(value, locale);
      input.readOnly = ready;
      input.setAttribute('aria-invalid', String(value !== null && !ready));
      panel.querySelector('[data-check-calculation]').hidden = ready;
      const feedback = panel.querySelector('[data-calculation-feedback]');
      feedback.innerHTML = ready ? t('correct') + show(step.calculation.solution)
        : value === null ? t('calculateFirst') : t('checkAgain') + show(step.calculation.hint);
    }
    const answer = record?.attempts.at(-1);
    panel.querySelector('#workshop-prompt').hidden = !ready;
    panel.querySelector('.workshop-options').hidden = !ready;
    const correct = answer === step.correct;
    for (const option of panel.querySelectorAll('[data-workshop-choice]')) {
      const selected = answer === Number(option.dataset.workshopChoice);
      option.disabled = !ready;
      option.setAttribute('aria-pressed', String(selected));
      option.classList.toggle('is-right', selected && correct);
      option.classList.toggle('is-wrong', selected && !correct);
    }
    const feedback = panel.querySelector('.workshop-feedback');
    feedback.hidden = answer === undefined;
    feedback.classList.toggle('is-right', correct);
    feedback.classList.toggle('is-wrong', answer !== undefined && !correct);
    feedback.innerHTML = answer === undefined ? '' : (correct ? t('correct') : t('reconsider')) + show(step.choices[answer].why);
    panel.querySelector('[data-workshop-next]').hidden = !correct;
  }

  function update(action, value) {
    const oldStep = state.step;
    state = progress.updateWorkshop(item, oldStep, action, value);
    if (oldStep === state.step) refreshAnswers();
    else {
      renderDecision();
      panel.querySelector('h2').focus();
    }
  }

  panel.addEventListener('submit', event => {
    if (!event.target.matches('[data-calculation]')) return;
    event.preventDefault();
    const input = panel.querySelector('[data-calculation-input]');
    if (input.readOnly) return;
    const value = parseClinicalNumber(input.value);
    if (value === null) {
      panel.querySelector('[data-calculation-feedback]').textContent = t('enterNumber');
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    update('calculate', value);
    if (input.readOnly) panel.querySelector('[data-workshop-choice]')?.focus();
    else input.select();
  });
  panel.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-workshop-choice')) update('choose', Number(button.dataset.workshopChoice));
    else if (button.hasAttribute('data-workshop-next')) update('advance');
    else if (button.hasAttribute('data-workshop-restart')) {
      progress.restartWorkshop(item.id);
      state = progress.workshopRecord(item);
      renderDecision();
      panel.querySelector('h2').focus();
    }
  });
  renderDecision();
}
