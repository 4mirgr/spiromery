import { cases as sourceCases } from './cases.mjs';

const content = {
  normal: {
    title: 'Normal spirometry',
    label: 'Baseline evaluation',
    tag: 'Foundations',
    story: 'An asymptomatic 28-year-old without occupational exposures presents for baseline testing. Three maneuvers are acceptable and repeatable.',
    extra: [
      ['Total lung capacity (TLC)', 'Lower limit of normal (LLN) 4.7 L'],
      ['Diffusing capacity for carbon monoxide (DLCO)', 'Within the reference range'],
    ],
    questions: [
      ['What do you check first?', ['Quality of each measurement', 'Global Initiative for Chronic Obstructive Lung Disease (GOLD) airflow obstruction grade', 'Type of inhaled medication'], 'Review the numbers once acceptability and repeatability are established.'],
      ['What is the physiologic interpretation?', ['Restrictive', 'Normal', 'Mixed'], 'The ratio is about 0.83. It, forced vital capacity (FVC) and forced expiratory volume in one second (FEV₁) all exceed their lower limits of normal (LLNs).'],
      ['Does the patient need respiratory treatment?', ['Start an inhaled corticosteroid (ICS)', 'Start a long-acting beta₂-agonist with a long-acting muscarinic antagonist (LABA/LAMA)', 'There is no indication in this scenario'], 'Document the baseline. Treatment or routine repeat testing can wait for a clinical indication.'],
    ],
    assessment: 'Normal spirometry with adequate test quality. In a symptomatic patient, use the history to guide the next step even when spirometry is normal.',
  },
  asthma: {
    title: 'Asthma with a clear bronchodilator response',
    label: 'Variable wheeze',
    tag: 'Obstruction',
    story: 'Wheeze and nocturnal cough sometimes follow exercise and pollen exposure. The patient has a history of allergic rhinitis. The pre- and post-bronchodilator maneuvers are reliable.',
    extra: [
      ['Change in forced expiratory volume in one second (FEV₁)', '+20% of predicted · +31% from baseline'],
    ],
    questions: [
      ['What is the pre-bronchodilator pattern?', ['Restrictive', 'Obstructive', 'Normal'], 'The ratio of 0.58 is below the lower limit of normal (LLN). Forced vital capacity (FVC) is above its LLN.'],
      ['How do you assess the increase in FEV₁ by the European Respiratory Society and American Thoracic Society (ERS/ATS) criterion?', ['620 mL divided by 3.10 L', '620 mL divided by FVC', '620 mL divided by 2.00 L'], 'An increase of 20% of predicted meets the ERS/ATS criterion. A 31% increase from baseline and a 620 mL increase also meet the Global Initiative for Asthma (GINA) criterion.'],
      ['What should guide initial treatment?', ['Short-acting beta₂-agonist (SABA) alone', 'Long-acting beta₂-agonist (LABA) alone', 'Inhaled corticosteroid (ICS)-containing treatment guided by symptoms and risk'], 'GINA’s preferred track for most adults uses ICS–formoterol. Review symptom severity, exacerbation history, access and inhaler technique.'],
    ],
    assessment: 'Variable symptoms with a clear bronchodilator response support asthma. Consider chronic obstructive pulmonary disease (COPD) and laryngeal obstruction when the context suggests them. Provide a written action plan and review control and inhaler technique at follow-up.',
  },
  copd: {
    title: 'Chronic obstructive pulmonary disease with persistent obstruction',
    label: 'Smoking and progressive breathlessness',
    tag: 'Obstruction',
    story: 'The patient has a 42-pack-year smoking history, progressive breathlessness and a productive cough. The Chronic Airways Assessment Test (CAAT), formerly the COPD Assessment Test (CAT), score is 17. There were no moderate or severe exacerbations in the past year.',
    extra: [
      ['Diffusing capacity for carbon monoxide (DLCO)', 'Reduced'],
      ['Residual volume / total lung capacity (RV/TLC)', 'Upper limit of normal (ULN) 0.45'],
    ],
    questions: [
      ['Which ratio is used to assess for chronic obstructive pulmonary disease (COPD)?', ['Pre-bronchodilator ratio', 'Post-bronchodilator ratio, about 0.45', 'RV/TLC'], 'With the symptoms and exposure history, a ratio below 0.70 after bronchodilation meets the Global Initiative for Chronic Obstructive Lung Disease (GOLD) criterion.'],
      ['What mechanism is consistent with low DLCO and air trapping?', ['Emphysema', 'A definitely normal maneuver', 'Fixed tracheal stenosis'], 'Emphysema is likely. Check hemoglobin and test quality, and consider imaging and other causes of low DLCO as indicated.'],
      ['Which initial plan is most appropriate?', ['Symptom-directed treatment with a long-acting beta₂-agonist and long-acting muscarinic antagonist (LABA/LAMA), plus smoking cessation', 'Inhaled corticosteroid (ICS) alone', 'Long-term antibiotics for every patient'], 'Post-bronchodilator forced expiratory volume in one second is 1.53 ÷ 3.05 L, or 50.2% predicted, giving airflow obstruction grade 2. A symptom score of 17 and zero moderate or severe exacerbations in 12 months give clinical group B. Dual long-acting bronchodilation is preferred in this group. Review smoking cessation, pulmonary rehabilitation, vaccinations and inhaler technique.'],
    ],
    assessment: 'The findings support COPD. Consider concomitant asthma, bronchiectasis with purulent sputum or recurrent infection, and cardiac disease if dyspnea is disproportionate. Exacerbations, blood eosinophils and concomitant asthma inform the role of ICS.',
  },
  ild: {
    title: 'Restriction in interstitial lung disease',
    label: 'Dry cough and crackles',
    tag: 'Restriction',
    story: 'The patient reports a dry cough and exertional breathlessness. Fine crackles are audible at both lung bases.',
    extra: [
      ['Total lung capacity (TLC)', 'Lower limit of normal (LLN) 4.8 L'],
      ['Diffusing capacity for carbon monoxide (DLCO)', 'Reduced after accounting for hemoglobin'],
    ],
    questions: [
      ['What should you measure when the ratio is about 0.87 and forced vital capacity (FVC) is low?', ['Total lung capacity (TLC)', 'Only peak expiratory flow (PEF)', 'Repeat the fixed GOLD ratio'], 'A TLC below the lower limit of normal confirms restriction.'],
      ['Which investigation is most useful with crackles and low DLCO?', ['High-resolution computed tomography (HRCT) and review of exposures and autoimmune symptoms', 'A therapeutic inhaler trial alone', 'Follow-up without further testing'], 'Interstitial lung disease (ILD) is likely. Use HRCT and the history to investigate the cause.'],
      ['When should you consider antifibrotic therapy?', ['As soon as FVC is low', 'After confirming the diagnosis and an appropriate indication', 'Once the ratio drops below 0.70'], 'Therapy depends on the specific diagnosis. In fibrotic interstitial lung disease other than idiopathic pulmonary fibrosis, progressive pulmonary fibrosis requires at least two of worsening symptoms, physiological decline and radiological progression within a year, with no alternative explanation. Prior management and disease subtype inform the antifibrotic decision.'],
    ],
    assessment: 'Confirmed restriction with impaired gas transfer. Use the history, HRCT and multidisciplinary review when indicated to distinguish IPF, connective tissue disease-associated ILD, hypersensitivity pneumonitis and medication-induced disease.',
  },
  trapping: {
    title: 'Air trapping with low forced vital capacity',
    label: 'Reassessing low forced vital capacity',
    tag: 'Obstruction',
    story: 'The patient has a smoking history and prolonged expiration. A previous report labeled the pattern mixed based on reduced forced vital capacity (FVC) alone.',
    extra: [
      ['Total lung capacity (TLC)', 'Lower limit of normal (LLN) 4.9 L'],
      ['Pre-bronchodilator residual volume / total lung capacity (RV/TLC)', 'Upper limit of normal (ULN) 0.44'],
    ],
    questions: [
      ['What can you say before measuring TLC?', ['The ratio of forced expiratory volume in one second to forced vital capacity (FEV₁/FVC) is low, and FVC is low', 'A mixed pattern is confirmed', 'Pure restriction is confirmed'], 'The ratio indicates obstruction. Lung volumes are still needed to explain the reduced FVC.'],
      ['What is the interpretation with lung volume data?', ['Obstruction with air trapping', 'Restriction', 'Mixed impairment'], 'TLC is preserved and RV/TLC is high. A higher residual volume leaves less volume available for vital capacity (VC).'],
      ['What is a useful clinical next step?', ['Evaluate for chronic obstructive pulmonary disease (COPD) and other causes of obstruction using the history, exposures and post-bronchodilator ratio', 'Start antifibrotic therapy', 'Use FVC alone to monitor treatment'], 'A post-bronchodilator ratio below 0.70 supports COPD in the appropriate clinical setting. The magnitude of bronchodilator response cannot distinguish asthma from COPD. After establishing the disease, consider symptoms, exacerbations and test quality during follow-up.'],
    ],
    assessment: 'A low ratio, preserved TLC and high RV/TLC support air trapping as the explanation for reduced FVC. Review expiratory maneuver quality, exposures and symptoms.',
  },
  mixed: {
    title: 'Confirmed mixed ventilatory impairment',
    label: 'Wheeze with crackles',
    tag: 'Mixed impairment',
    story: 'The patient has a smoking history, wheeze and basal crackles. Prior computed tomography (CT) showed emphysematous changes and reticulation.',
    extra: [
      ['Total lung capacity (TLC)', 'Lower limit of normal (LLN) 4.62 L'],
      ['Diffusing capacity for carbon monoxide (DLCO)', 'Reduced'],
    ],
    questions: [
      ['Which two measurements confirm mixed impairment?', ['The ratio and TLC both below their LLNs', 'Low forced expiratory volume in one second (FEV₁) and forced vital capacity (FVC)', 'Low peak expiratory flow (PEF) and DLCO'], 'The low ratio confirms the obstructive component. Low TLC confirms the restrictive component.'],
      ['Which possibility is worth investigating?', ['Peripheral airflow obstruction with coexisting parenchymal disease', 'Fixed central airway stenosis in every case', 'A short maneuver as the sole explanation'], 'The obstructive and restrictive components can have different causes.'],
      ['What is the next step?', ['Inhaled corticosteroid (ICS) for every patient', 'Correlate high-resolution computed tomography (HRCT) with the findings and assess each component separately', 'Repeat peak expiratory flow alone'], 'Review imaging, exposures, lung volumes, DLCO and serial changes to guide cause-specific treatment.'],
    ],
    assessment: 'This is mixed impairment. Evaluate for coexisting emphysema and fibrosis in this scenario. Some people with both conditions have nearly preserved volumes and markedly reduced DLCO.',
  },
  'quality-case': {
    title: 'Early termination of expiration',
    label: 'Inconsistent maneuvers',
    tag: 'Quality control',
    story: 'The patient stops exhaling after about 1.3 seconds on every maneuver. There is no visible plateau and forced vital capacity (FVC) varies by more than 150 mL between maneuvers.',
    extra: [
      ['End-of-expiration quality', 'Visible early termination'],
    ],
    questions: [
      ['Which measurement is most likely to be underestimated?', ['Forced vital capacity (FVC)', 'Measured total lung capacity (TLC)', 'Diffusing capacity for carbon monoxide (DLCO)'], 'Early termination can underestimate FVC and artificially raise the ratio.'],
      ['How should you assess forced expiratory volume in one second (FEV₁)?', ['Separately from FVC, using the first-second criteria', 'Always unusable', 'Always acceptable'], 'If the start was acceptable and a full second was recorded without an artifact affecting it, FEV₁ can be assessed independently.'],
      ['What should you do next?', ['Report confirmed restriction', 'Coach the patient and repeat when feasible and safe', 'Treat based on the recorded ratio'], 'Improve test quality where possible. If you cannot obtain better maneuvers, describe the resulting limitation in the report.'],
    ],
    assessment: 'Early termination makes FVC unreliable. The recorded FVC of 3.30 L yields a ratio of about 0.91. In this maneuver, a high ratio cannot exclude obstruction or confirm restriction.',
  },
  'central-airway': {
    title: 'Fixed central airway stenosis',
    label: 'Exertional stridor',
    tag: 'Loop morphology',
    story: 'The patient has breathlessness and exertional stridor after prolonged intubation. Both limbs flatten across multiple maneuvers with good effort.',
    extra: [
      ['Loop limbs', 'Repeatable'],
    ],
    questions: [
      ['Which pattern fits the loop?', ['Fixed large-airway obstruction', 'Pure restriction', 'Normal loop'], 'Limitation of both limbs raises suspicion for fixed stenosis.'],
      ['What diagnosis matters given this history?', ['Post-intubation stenosis', 'Idiopathic pulmonary fibrosis (IPF)', 'Diaphragm weakness'], 'Post-intubation tracheal stenosis is an important possibility.'],
      ['What is the appropriate next step?', ['Specialist airway evaluation and confirmation by imaging or endoscopy', 'Long-term escalation of inhaled corticosteroids (ICS) alone', 'Treatment based solely on the ratio'], 'The severity of respiratory distress and stridor determines urgency. Prioritize immediate assessment if the patient is unstable.'],
    ],
    assessment: 'The differential includes tracheal stenosis, a mass and external compression. When only the inspiratory limb flattens and symptoms vary, also consider inducible laryngeal obstruction.',
  },
  borderline: {
    title: 'Borderline ratio in an older adult',
    label: 'Mild breathlessness in an older adult',
    tag: 'Reference limits',
    story: 'The patient has prolonged smoke exposure and mild breathlessness. This is the first post-bronchodilator test.',
    extra: [
      ['Post-bronchodilator ratio', 'Above the lower limit of normal (LLN) and below 0.70'],
    ],
    questions: [
      ['How does the European Respiratory Society and American Thoracic Society (ERS/ATS) classify the ratio?', ['At or above the lower limit of normal (LLN)', 'Severely reduced', 'Confirms restriction'], 'Physiologic interpretation uses the individual’s LLN.'],
      ['How does the ratio compare with the Global Initiative for Chronic Obstructive Lung Disease (GOLD) criterion?', ['Below the fixed threshold and in the range that needs confirmation', 'Above 0.70', 'The clinical setting is irrelevant'], 'A ratio of 0.69 is below 0.70 and in the 0.60 to 0.80 range. Repeat testing on a separate occasion is recommended.'],
      ['What is the next step?', ['Make a definitive diagnosis from this single test', 'Review test quality and risk factors and repeat on a separate occasion', 'Start oral corticosteroids'], 'Biologic variation and reference equations matter for borderline values. Consider nonpulmonary causes of breathlessness as indicated.'],
    ],
    assessment: 'Report the disagreement between criteria. Chronic obstructive pulmonary disease (COPD) is a clinical diagnosis confirmed by spirometry. A borderline result requires assessment of the context and whether the finding persists.',
  },
  'low-dlco': {
    title: 'Normal spirometry with low gas transfer',
    label: 'Oxygen desaturation during walking',
    tag: 'Additional testing',
    story: 'The patient reports progressive exertional breathlessness. Oxygen saturation fell during walking and spirometry quality is adequate.',
    extra: [
      ['Total lung capacity (TLC)', 'Lower limit of normal (LLN) 4.65 L'],
      ['Diffusing capacity for carbon monoxide (DLCO)', 'Hemoglobin accounted for'],
    ],
    questions: [
      ['What is the spirometry pattern?', ['Restrictive', 'Normal', 'Obstructive'], 'Forced expiratory volume in one second (FEV₁), forced vital capacity (FVC) and their ratio are within the reference range.'],
      ['What is a reasonable differential for low DLCO?', ['Pulmonary vascular disease or early interstitial lung disease (ILD)', 'Muscle weakness alone', 'Confirmed asthma'], 'Hemoglobin has already been accounted for in this report. Verify gas-transfer test quality, then pursue pulmonary vascular disease, emphysema or early interstitial lung disease according to the history.'],
      ['What guides the next investigation?', ['FEV₁ percent predicted alone', 'History, examination, oxygenation and additional findings', 'Response to a short-acting beta₂-agonist (SABA) alone'], 'After checking DLCO quality and hemoglobin, choose echocardiography, high-resolution computed tomography (HRCT) or a vascular workup according to clinical probability.'],
    ],
    assessment: 'The patient has breathlessness and impaired gas transfer with normal spirometry. Further evaluation is needed to explain the symptoms.',
  },
  weakness: {
    title: 'Respiratory muscle weakness',
    label: 'Orthopnea and weak cough',
    tag: 'Restriction',
    story: 'The patient has proximal weakness, orthopnea and a weak cough. Daytime resting oxygen saturation is normal.',
    extra: [
      ['Total lung capacity (TLC)', 'Lower limit of normal (LLN) 4.85 L'],
      ['Supine vital capacity (VC)', 'Seated VC 2.20 L · 30% decline'],
    ],
    questions: [
      ['What can you report before seeing the lung volumes?', ['Low forced vital capacity with a preserved ratio. Measure total lung capacity.', 'Obstruction', 'Confirmed mixed impairment'], 'Forced vital capacity is 2.14 L, below its lower limit of 3.14 L. The ratio is preserved at 0.86. Measure total lung capacity to establish whether restriction is present.'],
      ['Which finding supports diaphragm weakness?', ['A fall in supine vital capacity with orthopnea', 'A ratio above 0.70 alone', 'Normal tidal volume in all positions'], 'Total lung capacity is now available. At 4.10 L it is below the lower limit of 4.85 L, confirming restriction. A 30% fall in supine vital capacity with orthopnea warrants testing respiratory muscle strength.'],
      ['What is the next step?', ['Start antifibrotic therapy', 'Measure maximal inspiratory pressure (MIP) or sniff nasal inspiratory pressure (SNIP), and assess sleep-related hypoventilation and neuromuscular causes', 'Recommend exercise only'], 'Normal daytime saturation can coexist with sleep-related hypoventilation. Consider ventilatory support and cough assistance according to the findings.'],
    ],
    assessment: 'Extrapulmonary restriction is likely. Use examination and targeted testing to distinguish diaphragm dysfunction, neuromuscular disease and other mechanical causes.',
  },
  preserved: {
    title: 'Preserved ratio with low forced vital capacity',
    label: 'Exertional breathlessness and overweight',
    tag: 'Nonspecific pattern',
    story: 'The patient is overweight and has exertional breathlessness. Test quality is good. Before and after bronchodilation the ratio is preserved, while forced expiratory volume in one second (FEV₁) and forced vital capacity (FVC) are below their lower limits of normal (LLNs).',
    extra: [
      ['Total lung capacity (TLC)', 'Lower limit of normal (LLN) 4.70 L'],
      ['Residual volume / total lung capacity (RV/TLC)', 'Upper limit of normal (ULN) 0.43'],
    ],
    questions: [
      ['What should you report before measuring TLC?', ['Low FVC with preserved ratio and possible restriction', 'Confirmed restriction', 'Confirmed mixed impairment'], 'Describe the findings initially. Measuring TLC is necessary to confirm restriction.'],
      ['What does normal TLC establish?', ['A nonspecific pattern', 'Definite restriction', 'Confirmed obstruction'], 'A normal TLC with preserved ratio and reduced spirometric values supports a nonspecific pattern.'],
      ['What does the label preserved ratio impaired spirometry (PRISm) add?', ['It confirms the need to start treatment for chronic obstructive pulmonary disease (COPD)', 'It describes a subgroup and supports evaluating the cause and following the patient', 'It confirms obesity as the cause'], 'PRISm is a descriptive category with different possible trajectories. Review the pattern, test quality and clinical status over time.'],
    ],
    assessment: 'This is a nonspecific pattern. The post-bronchodilator ratio is 0.81 and post-bronchodilator FEV₁ is about 69% predicted, which also fits the operational definition of PRISm. Consider asthma, small-airway disease and mechanical factors as appropriate, and monitor changes over time.',
  },
};

const localExtraValues = {
  'quality-case': { 0: 'No plateau' },
  'central-airway': { 0: 'Flat inspiratory and expiratory limbs' },
};

export const caseLabels = sourceCases.map(item => content[item.id].label);

export const cases = sourceCases.map(item => {
  const { title, tag, story, extra, questions, assessment } = content[item.id];
  const age = item.ages.replace(/[۰-۹]/g, digit => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)).match(/\d+/)[0];
  return {
    ...item, title, tag, story, assessment, ages: `${age} years old`,
    extra: item.extra.map(([, value], index) => [
      extra[index][0], localExtraValues[item.id]?.[index] ?? value, extra[index][1],
    ]),
    questions: questions.map(([prompt, choices, explanation], index) => [
      prompt, choices, item.questions[index][2], explanation,
    ]),
  };
});

export const caseMistakes = {
  normal: [
    [null, 'Airflow grading applies after chronic obstructive pulmonary disease is established. First verify that this baseline test is interpretable.', 'Medication selection requires a clinical indication. Start with the quality of the three maneuvers.'],
    ['Total lung capacity is 5.9 L, above its lower limit of 4.7 L. A restrictive defect requires a low total lung capacity.', null, 'Mixed impairment requires both a low ratio and a low total lung capacity. Here the ratio is 0.83 and total lung capacity is 5.9 L, both above their lower limits.'],
    ['There are no variable respiratory symptoms or other findings here to justify an inhaled corticosteroid.', 'Dual bronchodilation treats symptomatic obstructive disease. This patient is asymptomatic and the measured ratio is 0.83.', null],
  ],
  asthma: [
    ['Forced vital capacity is 3.45 L, above its lower limit of 3.00 L. The abnormal finding is the ratio of 0.58. Restriction would require a low total lung capacity.', null, 'Divide 2.00 by 3.45. The result is 0.58, below the individual lower limit of 0.70.'],
    [null, 'The increase is in forced expiratory volume in one second. Use the predicted value of that same measure, 3.10 L.', 'Dividing by 2.00 L gives the 31% change from baseline. The technical reporting standard asks how large the change is relative to the predicted 3.10 L.'],
    ['A short-acting bronchodilator can relieve wheeze. Alone it leaves the airway inflammation untreated and increases the risk of severe exacerbations.', 'A long-acting beta₂-agonist used alone in asthma increases the risk of serious outcomes. Select a regimen containing an inhaled corticosteroid.', null],
  ],
  copd: [
    ['The pre-treatment ratio shows obstruction on that maneuver. To assess persistent obstruction in this smoker, calculate the ratio after bronchodilation.', null, 'The ratio of residual volume to total lung capacity measures air trapping. Use the post-bronchodilator expiratory volumes, 1.53 and 3.41 L, for the diagnostic ratio.'],
    [null, 'The gas-transfer z-score is −2.7 and the residual-volume fraction is 0.54, above its upper limit of 0.45. A technically acceptable maneuver can still show abnormal physiology.', 'Fixed tracheal stenosis typically flattens both loop limbs. Loss of gas-exchanging surface better explains reduced transfer with air trapping in a heavy smoker.'],
    [null, 'A symptom score of 17 and no moderate or severe exacerbations in 12 months place this patient in group B. An inhaled corticosteroid alone would leave the breathlessness without the recommended long-acting bronchodilation.', 'No exacerbations occurred in the prior year. Long-term antibiotics are reserved for selected patients with ongoing exacerbations after appropriate inhaled treatment.'],
  ],
  ild: [
    [null, 'Peak expiratory flow describes maximal flow. It cannot determine whether the total volume in the lungs is low.', 'The fixed post-bronchodilator ratio addresses airflow obstruction. With a ratio of 0.87 and low forced vital capacity, the unresolved question is lung size.'],
    [null, 'An inhaler trial alone would delay evaluation of the basal crackles and markedly reduced gas transfer. These findings warrant lung imaging and an exposure history.', 'Crackles, exertional symptoms and a gas-transfer z-score of −3.4 warrant assessment of the lung parenchyma now.'],
    ['Low forced vital capacity has several causes. Even confirmed restriction does not establish a fibrosing disease or its treatment indication.', null, 'A ratio below 0.70 is used for airflow obstruction in a different setting. Fibrosis may progress while the ratio stays preserved.'],
  ],
  trapping: [
    [null, 'A low forced vital capacity can reflect retained gas. Confirm a restrictive component by measuring total lung capacity.', 'The ratio is 1.34 ÷ 2.39, about 0.56, below the lower limit of 0.66. Pure restriction would not account for that obstructive component.'],
    [null, 'Total lung capacity is 6.2 L, above its lower limit of 4.9 L. The residual-volume fraction is high at 0.60.', 'A mixed pattern needs a low total lung capacity. Here the low forced vital capacity accompanies retained gas with a preserved total lung capacity.'],
    [null, 'The measured lung volume is preserved and the report gives no evidence of a fibrosing interstitial disease. Investigate the persistent low expiratory ratio and exposure history.', 'Forced vital capacity changes with air trapping and how long the patient exhales. Follow symptoms, exacerbations, test quality and the post-bronchodilator ratio as well.'],
  ],
  mixed: [
    [null, 'Both expiratory volumes can fall in obstruction with air trapping. To confirm a mixed defect, evaluate the ratio and independently measured total lung capacity.', 'Peak expiratory flow and gas transfer address different processes. Neither measurement establishes that total lung capacity is low.'],
    [null, 'The low ratio and total lung capacity of 4.18 L, plus emphysema and reticulation on imaging, favor coexisting peripheral and parenchymal processes.', 'Stopping early may reduce forced vital capacity. It cannot account for the independently measured low total lung capacity or the reticulation on imaging.'],
    ['Inhaled corticosteroids require a disease-specific indication. They would not address the finding of reticulation and reduced gas transfer.', null, 'A peak-flow measurement cannot explain the total lung capacity of 4.18 L or the reduced gas transfer. Review the imaging and investigate each component.'],
  ],
  'quality-case': [
    [null, 'Total lung capacity is measured with a separate lung-volume test. Stopping this forced expiration early directly truncates the exhaled volume.', 'Gas transfer is measured in a separate maneuver. Look at which volume would still have been increasing at 1.3 seconds.'],
    [null, 'The maneuver lasted about 1.3 seconds. A clean first second can still yield a usable one-second volume despite the poor endpoint.', 'A duration greater than one second is insufficient. Verify the start, absence of cough or glottic closure in that second, and the repeatability of the one-second volume.'],
    ['Early termination underestimates forced vital capacity. Confirming restriction requires a dependable measurement of total lung capacity.', null, 'The underestimated denominator inflates the ratio to about 0.91. Acting on that ratio risks missing obstruction.'],
  ],
  'central-airway': [
    [null, 'Restriction reduces lung volume and requires a low total lung capacity. It does not explain reproducible flattening of both loop limbs.', 'Flattening on both inspiration and expiration across good-effort maneuvers is abnormal, especially with exertional stridor.'],
    [null, 'Pulmonary fibrosis can reduce volumes and gas transfer. Previous prolonged intubation, stridor and flattened loop limbs point to a central airway lesion.', 'Diaphragm weakness more often causes orthopnea and a fall in supine vital capacity. Both loop limbs flatten here after prolonged intubation.'],
    [null, 'Escalating asthma medication could delay recognition of a mechanical airway lesion. Resting stridor or respiratory distress calls for immediate airway assessment.', 'The numeric ratio does not locate a central lesion. Use the stridor, intubation history and both loop limbs to direct airway evaluation.'],
  ],
  borderline: [
    [null, 'The post-bronchodilator ratio is 0.69, above this patient’s lower limit of 0.63. The individual reference range does not show a reduced ratio.', 'Restriction requires total lung capacity below its lower limit. A preserved ratio alone does not measure total lung capacity.'],
    [null, 'Dividing 1.95 by 2.83 gives about 0.69, just below 0.70.', 'Smoke exposure and breathlessness increase clinical suspicion. Because the ratio is close to the fixed threshold, repeat testing helps establish persistence.'],
    ['A post-bronchodilator ratio of 0.69 falls in the 0.60–0.80 range where biological variation can change the classification on repeat testing.', null, 'Stable mild breathlessness and a borderline ratio do not establish an acute exacerbation for which systemic corticosteroids might be considered.'],
  ],
  'low-dlco': [
    ['Forced vital capacity is 3.77 L, above the lower limit of 3.15 L. An exertional fall in oxygen saturation alone does not establish restriction.', null, 'The ratio is about 0.81, above its lower limit of 0.71. The oxygen desaturation still needs investigation.'],
    [null, 'Muscle weakness can reduce vital capacity, but the volumes here are preserved. A gas-transfer z-score of −2.8 with exertional desaturation needs a vascular or parenchymal explanation.', 'Low gas transfer alone does not establish variable airflow limitation. Asthma often has normal or high gas transfer.'],
    ['The one-second volume is within range. Its percent predicted alone cannot explain exertional desaturation or choose between vascular and parenchymal testing.', null, 'A bronchodilator response addresses airflow variability. It does not explain the low gas transfer and exertional desaturation.'],
  ],
  weakness: [
    [null, 'The ratio is 1.83 ÷ 2.14, about 0.86, above its lower limit of 0.70. Look instead at the low forced vital capacity.', 'A mixed defect requires both a low ratio and a low total lung capacity. The ratio is preserved and lung volumes have not yet been shown.'],
    [null, 'A preserved ratio occurs in several conditions. The posture-dependent fall in vital capacity from 2.20 to 1.54 L provides more specific evidence of diaphragm dysfunction.', 'Tidal volume in both positions has not been measured. The recorded change is a 30% drop in supine vital capacity with orthopnea.'],
    ['The postural change, proximal weakness and weak cough suggest a neuromuscular cause. There is no evidence here of fibrosing interstitial lung disease.', null, 'Exercise alone misses possible nocturnal hypoventilation and ineffective cough. Normal oxygen saturation while awake does not assess ventilation during sleep.'],
  ],
  preserved: [
    [null, 'A reduced forced vital capacity may reflect true restriction, incomplete exhalation or other causes. Measure total lung capacity to establish restriction.', 'The ratio of about 0.80 is above the lower limit of 0.69. Mixed impairment also requires independently confirmed low total lung capacity.'],
    [null, 'Total lung capacity is 5.45 L, above its lower limit of 4.70 L. The low forced vital capacity therefore does not meet the criterion for restriction.', 'A normal total lung capacity does not establish obstruction. The measured post-bronchodilator ratio is preserved at about 0.81.'],
    ['The post-bronchodilator ratio is 0.81. A low one-second volume alone does not establish chronic obstructive pulmonary disease or an indication for its inhaled treatment.', null, 'Excess weight may contribute to symptoms, but this descriptive spirometric pattern has multiple causes. Review exposures, symptoms, quality and change over time.'],
  ],
};
