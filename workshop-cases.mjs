const bilingual = (fa, en) => ({ fa, en });
const choice = (fa, en, reasonFa, reasonEn) => ({
  text: bilingual(fa, en),
  why: bilingual(reasonFa, reasonEn),
});

const measurement = bilingual('شاخص', 'Measurement');
const before = bilingual('پیش از گشادکننده برونش', 'Before bronchodilator');
const after = bilingual('پس از گشادکننده برونش', 'After bronchodilator');
const predicted = bilingual('مقدار پیش‌بینی‌شده', 'Predicted');
const lowerLimit = bilingual('حد پایین طبیعی (Lower Limit of Normal)', 'Lower limit of normal');
const firstSecond = bilingual(
  'حجم بازدمی اجباری در ثانیه اول (Forced Expiratory Volume in One Second, FEV₁)، لیتر',
  'Forced expiratory volume in one second (FEV₁), liters',
);
const vitalCapacity = bilingual(
  'ظرفیت حیاتی اجباری (Forced Vital Capacity, FVC)، لیتر',
  'Forced vital capacity (FVC), liters',
);
const ratio = bilingual(
  'نسبت حجم ثانیه اول به ظرفیت حیاتی اجباری (Forced Expiratory Volume in One Second / Forced Vital Capacity)',
  'Ratio of forced expiratory volume in one second to forced vital capacity',
);
const calculate = bilingual('محاسبه کنید', 'Calculate');

export const workshops = [
  {
    id: 'exertional-dyspnea',
    refs: ['technique', 'interpretation', 'copd'],
    reading: bilingual(
      'گزارش ۲۰۲۷ ابتکار جهانی بیماری مزمن انسدادی ریه (Global Initiative for Chronic Obstructive Lung Disease)، شکل‌های ۲٫۱۱ و ۲٫۱۴ برای درجه و گروه، و ۳٫۸ تا ۳٫۱۰ برای انتخاب و بازبینی داروها.',
      'Global Initiative for Chronic Obstructive Lung Disease 2027 report, Figures 2.11 and 2.14 for grade and clinical group, and Figures 3.8–3.10 for initial therapy, follow-up and corticosteroid selection.',
    ),
    title: bilingual('تنگی نفس هنگام بالا رفتن از پله', 'Breathlessness on the stairs'),
    patient: bilingual(
      'مردی ۶۷ ساله با سابقه مصرف سیگار معادل ۴۵ پاکت‌ـ‌سال (Pack-years)، برای تنگی نفس پیشرونده و خلط صبحگاهی آمده است. امروز پایدار است. پیش و پس از گشادکننده برونش (Bronchodilator) سه مانور پذیرفتنی و تکرارپذیر ثبت شده است.',
      'A 67-year-old man with a 45 pack-year smoking history reports progressive exertional breathlessness and morning sputum. He is clinically stable. Three acceptable, repeatable maneuvers were obtained both before and after a bronchodilator.',
    ),
    report: {
      columns: [measurement, before, after, predicted, lowerLimit],
      rows: [
        [firstSecond, bilingual('۱٫۲۰', '1.20'), bilingual('۱٫۳۵', '1.35'), bilingual('۳٫۰۰', '3.00'), bilingual('۲٫۰۲', '2.02')],
        [vitalCapacity, bilingual('۲٫۹۵', '2.95'), bilingual('۳٫۲۰', '3.20'), bilingual('۴٫۰۰', '4.00'), bilingual('۲٫۷۵', '2.75')],
        [ratio, calculate, calculate, bilingual('۰٫۷۵', '0.75'), bilingual('۰٫۶۵', '0.65')],
      ],
    },
    steps: [
      {
        title: bilingual('اعداد گزارش', 'Read the report'),
        prompt: bilingual(
          'با داده‌های پس از دارو، کدام محاسبه و تفسیر را ثبت می‌کنید؟',
          'Which calculation and interpretation would you document using the post-bronchodilator values?',
        ),
        choices: [
          choice('۱٫۳۵ ÷ ۳٫۲۰ ≈ ۰٫۴۲؛ انسداد جریان هوا (Airflow Obstruction) پابرجاست.', '1.35 ÷ 3.20 ≈ 0.42. Airflow obstruction persists.',
            'هر دو عدد از ستون پس از دارو هستند. نسبت ۰٫۴۲ هم زیر حد پایین طبیعی فرد یعنی ۰٫۶۵ است و هم زیر آستانه ۰٫۷۰. این یافته در کنار مواجهه با دخانیات و علائم، از تشخیص بیماری مزمن انسدادی ریه (Chronic Obstructive Pulmonary Disease) پشتیبانی می‌کند.',
            'Both values come from the post-bronchodilator column. The ratio of 0.42 is below both his lower limit of 0.65 and the fixed threshold of 0.70. In a symptomatic person with this exposure history, it supports chronic obstructive pulmonary disease.'),
          choice('۱٫۳۵ ÷ ۴٫۰۰ ≈ ۰٫۳۴؛ این نسبت پس از دارو است.', '1.35 ÷ 4.00 ≈ 0.34. This is the post-bronchodilator ratio.',
            'عدد ۴٫۰۰ ظرفیت حیاتی اجباری پیش‌بینی‌شده (Predicted Forced Vital Capacity) است. مخرج نسبت باید ظرفیت حیاتی اندازه‌گیری‌شده در همان وضعیت باشد. به ستون پس از دارو برگردید و عدد ۳٫۲۰ را انتخاب کنید.',
            'The 4.00 is the predicted forced vital capacity. The ratio uses the measured vital capacity under the same test condition. Read the post-bronchodilator column again and use 3.20.'),
          choice('با افزایش حجم ثانیه اول، انسداد برطرف شده است.', 'The first-second volume rose, so the obstruction resolved.',
            'افزایش ۰٫۱۵ لیتری و طبیعی شدن نسبت دو پرسش جدا هستند. نسبت اندازه‌گیری‌شده پس از دارو حدود ۰٫۴۲ است. بزرگی پاسخ به گشادکننده برونش (Bronchodilator Response) به‌تنهایی آسم را از بیماری مزمن انسدادی ریه جدا نمی‌کند.',
            'An increase of 0.15 liters and normalization of the ratio answer different questions. The measured post-bronchodilator ratio is about 0.42. The size of a bronchodilator response alone cannot separate asthma from chronic obstructive pulmonary disease.'),
        ],
        correct: 0,
      },
      {
        title: bilingual('درجه و گروه بالینی', 'Grade and clinical group'),
        update: bilingual(
          'در ۱۲ ماه گذشته یک بار به علت تشدید بیماری ریوی (Exacerbation) بستری شده است. در آن بستری پنومونی (Pneumonia) تشخیص داده نشد. امتیاز آزمون ارزیابی راه‌های هوایی مزمن (Chronic Airways Assessment Test) او ۱۸ است. تاکنون درمان نگهدارنده استنشاقی نگرفته است.',
          'In the past 12 months he was hospitalized once for a respiratory exacerbation. Pneumonia was excluded during that admission. His Chronic Airways Assessment Test score is 18. He has never used maintenance inhaled treatment.',
        ),
        calculation: {
          label: bilingual('حجم بازدمی اجباری در ثانیه اول (Forced Expiratory Volume in One Second) پس از دارو چند درصد مقدار پیش‌بینی‌شده است؟ به نزدیک‌ترین عدد صحیح گرد کنید.', 'What is the post-bronchodilator forced expiratory volume in one second as a percentage of predicted? Round to the nearest whole number.'),
          unit: bilingual('درصد', '%'),
          answer: 45,
          tolerance: 0,
          hint: bilingual('عدد پس از دارو و عدد پیش‌بینی‌شده را از یک ردیف بردارید. نسبت آن‌ها را در ۱۰۰ ضرب کنید.', 'Use the post-bronchodilator and predicted values from the same row. Divide the former by the latter and multiply by 100.'),
          solution: bilingual('۱٫۳۵ تقسیم بر ۳٫۰۰، ضرب در ۱۰۰، برابر ۴۵ درصد است.', '1.35 divided by 3.00, multiplied by 100, is 45%.'),
        },
        prompt: bilingual('در ارزیابی اولیه، درجه انسداد و گروه بالینی او کدام است؟', 'At initial assessment, what are his airflow-obstruction grade and clinical group?'),
        choices: [
          choice('درجه ۲، گروه E', 'Grade 2, group E',
            'سابقه بستری گروه E را توجیه می‌کند. برای تعیین درجه، حجم ثانیه اولِ پس از دارو را بر مقدار پیش‌بینی‌شده همان شاخص تقسیم کنید. ۱٫۳۵ ÷ ۳٫۰۰ برابر ۴۵٪ است. درجه ۲ بازه ۵۰ تا کمتر از ۸۰٪ را پوشش می‌دهد.',
            'The hospitalization supports group E. To grade airflow obstruction, divide the post-bronchodilator first-second volume by its predicted value. 1.35 ÷ 3.00 is 45%. Grade 2 requires 50% to below 80% of predicted.'),
          choice('درجه ۳، گروه B', 'Grade 3, group B',
            '۴۵٪ مقدار پیش‌بینی‌شده با درجه ۳ سازگار است. امتیاز علامتی ۱۸ به‌تنهایی گروه B را تعیین نمی‌کند. بستری به علت تشدید در سال اخیر، بیمار را در گروه E قرار می‌دهد.',
            'The 45% of predicted is consistent with grade 3. A symptom score of 18 alone cannot assign group B. The exacerbation requiring hospitalization in the preceding year places him in group E.'),
          choice('درجه ۳، گروه E', 'Grade 3, group E',
            '۱٫۳۵ ÷ ۳٫۰۰ برابر ۴۵٪ مقدار پیش‌بینی‌شده و در بازه درجه ۳ (۳۰ تا کمتر از ۵۰٪) است. در ارزیابی آغازین طبق راهبرد ۲۰۲۷، دست‌کم یک تشدید متوسط یا شدید در ۱۲ ماه گذشته بیمار را در گروه E قرار می‌دهد. برای درجه از حجم ثانیه اولِ پیش‌بینی‌شده استفاده کردید. نسبت انسداد در مرحله قبل با ظرفیت حیاتی اندازه‌گیری‌شده محاسبه شد.',
            '1.35 ÷ 3.00 is 45% of predicted, within grade 3 (30% to below 50%). In the 2027 initial assessment, at least one moderate or severe exacerbation in the preceding 12 months places a patient in group E. The grading denominator is the predicted first-second volume. The airflow ratio in the previous step used measured vital capacity.'),
        ],
        correct: 2,
      },
      {
        title: bilingual('انتخاب درمان اولیه', 'Select initial treatment'),
        update: bilingual(
          'در دو شمارش خون در دوره پایدار، ائوزینوفیل خون (Blood Eosinophils) نزدیک ۳۴۰ سلول در میکرولیتر بوده است. طی سه سال دو بار پنومونی تأییدشده با تصویربرداری داشته است که از بستری مرحله قبل جدا هستند. شرح‌حال شواهدی به نفع آسم (Asthma) همراه ندارد.',
          'Two stable blood eosinophil counts were near 340 cells per microliter. He has had two radiographically confirmed pneumonias in three years, separate from the exacerbation admission. His history provides no evidence of concomitant asthma.',
        ),
        prompt: bilingual('چه تصمیمی را با بیمار مطرح می‌کنید؟', 'Which initial decision would you discuss with him?'),
        choices: [
          choice('به علت درجه ۳، کورتیکواستروئید استنشاقی (Inhaled Corticosteroid) را به تنهایی شروع کنیم.', 'Start an inhaled corticosteroid alone because the obstruction is grade 3.',
            'درجه ۳ میزان اختلال جریان را توصیف می‌کند. این بیمار علامت‌دار در گروه E به گشادکننده‌های طولانی‌اثر (Long-acting Bronchodilators) نیاز دارد. نقش داروی استروئیدی را با سابقه تشدید، ائوزینوفیل، آسم همراه و پنومونی بسنجید.',
            'Grade 3 describes the airflow impairment. This symptomatic group E patient needs long-acting bronchodilation. Weigh exacerbations, blood eosinophils, coexisting asthma and pneumonia history when assessing the role of an inhaled corticosteroid.'),
          choice('دو گشادکننده طولانی‌اثر را پیشنهاد دهیم و سود و خطر افزودن کورتیکواستروئید استنشاقی (Inhaled Corticosteroid) را با بیمار بسنجیم.', 'Offer dual long-acting bronchodilation and discuss the benefits and risks of adding an inhaled corticosteroid.',
            'برای شروع در گروه E، آگونیست بتا۲ طولانی‌اثر (Long-acting Beta₂-agonist) همراه آنتاگونیست موسکارینی طولانی‌اثر (Long-acting Muscarinic Antagonist) ترجیح دارد. با ائوزینوفیل حداقل ۳۰۰ می‌توان درمان سه‌دارویی را هم در نظر گرفت. سابقه دو پنومونی کفه زیان را سنگین‌تر می‌کند. تصمیم مشترک و زمان بازبینی را ثبت کنید.',
            'For initial group E treatment, a long-acting beta₂-agonist plus a long-acting muscarinic antagonist is preferred. A count of at least 300 supports considering initial triple therapy. His two previous pneumonias weigh against adding the corticosteroid. Document the shared choice and arrange review.'),
          choice('با ائوزینوفیل ۳۴۰، درمان سه‌دارویی برای همه الزامی است.', 'At 340 eosinophils, triple therapy is mandatory for everyone.',
            'شمارش ۳۴۰ احتمال سود کورتیکواستروئید استنشاقی (Inhaled Corticosteroid) در پیشگیری از تشدید را افزایش می‌دهد. دو پنومونی قبلی دلیل مهمی برای بررسی خطر عفونت در همین بیمار است. آستانه ۳۰۰ مجوز در نظر گرفتن درمان سه‌دارویی است.',
            'A count of 340 raises the likelihood that an inhaled corticosteroid will help prevent exacerbations. His two previous pneumonias are a specific reason to discuss infection risk. The threshold of 300 supports considering triple therapy.'),
        ],
        correct: 1,
      },
      {
        title: bilingual('ویزیت پیگیری', 'Follow-up visit'),
        update: bilingual(
          'بیمار پس از تصمیم مشترک دو گشادکننده طولانی‌اثر را انتخاب کرد. هشت هفته بعد هنوز روی پله تنگی نفس دارد. از آن زمان تشدیدی نداشته است. در نمایش عملی، نمی‌تواند دستگاه را برای دریافت دوز آماده کند.',
          'After discussion he chose dual long-acting bronchodilators. Eight weeks later he is still breathless on stairs. He has had no further exacerbations. When asked to demonstrate, he cannot prepare the inhaler to deliver a dose.',
        ),
        prompt: bilingual('در این ویزیت اولویت عملی چیست؟', 'What is the priority at this visit?'),
        choices: [
          choice('روش استفاده را اصلاح کنیم، اجرای بیمار را ببینیم و تنگی نفس را پس از مصرف صحیح دوباره بسنجیم.', 'Correct inhaler technique, observe a return demonstration and reassess breathlessness with effective delivery.',
            'نرسیدن دوز می‌تواند تنگی نفس مداوم را توضیح دهد. توانایی استفاده از دستگاه و پایبندی (Adherence) را بررسی کنید. ترک دخانیات (Smoking Cessation) و توان‌بخشی ریوی (Pulmonary Rehabilitation) را پیگیری کنید. در صورت ماندن تنگی نفس، علل قلبی یا کاهش آمادگی بدنی را بررسی کنید. تشدید تازه مسیر درمان را تغییر می‌دهد.',
            'Failure to deliver the dose could explain persistent breathlessness. Check device suitability and adherence. Address smoking cessation and pulmonary rehabilitation. If dyspnea persists, assess contributors such as cardiac disease or deconditioning. A new exacerbation would reopen the prevention decision.'),
          choice('به دلیل تنگی نفس باقی‌مانده، بی‌درنگ کورتیکواستروئید استنشاقی (Inhaled Corticosteroid) اضافه کنیم.', 'Immediately add an inhaled corticosteroid for the residual breathlessness.',
            'این بار مشکل اصلی تنگی نفس همراه خطای مشاهده‌شده در کاربرد دستگاه است. از شروع درمان تشدیدی رخ نداده است. افزودن استروئید خطای رساندن دارو را اصلاح نمی‌کند و سابقه پنومونی همچنان مهم است.',
            'The current problem is dyspnea with an observed device error. No exacerbation has occurred since treatment began. Adding a corticosteroid will not correct delivery, and his pneumonia history still matters.'),
          choice('به دلیل درجه ۳، اکسیژن طولانی‌مدت (Long-term Oxygen Therapy) تجویز کنیم.', 'Prescribe long-term oxygen because airflow obstruction is grade 3.',
            'درجه ۳ افت اکسیژن خون را اثبات نمی‌کند. برای تصمیم اکسیژن طولانی‌مدت باید اکسیژن‌رسانی بیمار در وضعیت پایدار را طبق معیارهای مربوط اندازه گرفت. امروز یک علت قابل‌اصلاح برای تنگی نفس دیده‌اید.',
            'Grade 3 does not establish hypoxemia. Long-term oxygen decisions require assessment against stable oxygenation criteria. Today you have already identified a correctable contributor to his symptoms.'),
        ],
        correct: 0,
      },
    ],
    takeaway: bilingual(
      'در گزارش سه سطر جدا بنویسید. نسبت پس از دارو برای تشخیص، درصد حجم ثانیه اول پیش‌بینی‌شده برای درجه، و سابقه تشدید و بار علائم برای تعیین گروه و انتخاب درمان اولیه به کار می‌روند.',
      'Write three separate lines in the report. Use the post-bronchodilator ratio for diagnosis, percent predicted first-second volume for airflow grade, and exacerbation history with symptom burden for clinical grouping and initial treatment.',
    ),
  },
  {
    id: 'night-shift-wheeze',
    refs: ['technique', 'interpretation', 'asthma'],
    reading: bilingual(
      'در راهبرد جهانی آسم (Global Initiative for Asthma) ۲۰۲۶، کادر ۱–۲ را برای تشخیص، ۴–۴ را برای شروع درمان و ۹–۴ را برای حمله در درمانگاه بخوانید. برای مخرج درصد، کادر ۱ بخش پاسخ به گشادکننده برونش در استاندارد تفسیر ۲۰۲۲ را ببینید.',
      'Global Initiative for Asthma 2026, Boxes 1-2 (diagnosis), 4-4 (initial treatment) and 9-4 (exacerbations in primary care). For the denominator, see Box 1 of the bronchodilator responsiveness section in the 2022 technical interpretation standard.',
    ),
    title: bilingual('خس‌خس در پایان شیفت شب', 'Wheeze at the end of a night shift'),
    patient: bilingual(
      'پرستار ۳۲ ساله‌ای که سیگار نمی‌کشد، از دوره‌های خس‌خس (Wheeze)، فشار سینه و سرفه سخن می‌گوید. علائم با ورزش و هوای سرد هم رخ می‌دهند و بعضی روزها کاملاً برطرف می‌شوند. هنوز درمان کنترل‌کننده شروع نشده است. هنگام آزمون پایدار است. مانورها پیش و پس از گشادکننده برونش (Bronchodilator) پذیرفتنی و تکرارپذیرند.',
      'A 32-year-old nurse who does not smoke reports episodic wheeze, chest tightness and cough. Cold air and exercise can also provoke symptoms, and on some days they disappear. No controller treatment has been started. The patient is stable during testing. The pre- and post-bronchodilator maneuvers are acceptable and repeatable.',
    ),
    report: {
      columns: [measurement, before, after, predicted, lowerLimit],
      rows: [
        [firstSecond, bilingual('۱٫۸۰', '1.80'), bilingual('۲٫۰۶', '2.06'), bilingual('۳٫۱۰', '3.10'), bilingual('۲٫۴۵', '2.45')],
        [vitalCapacity, bilingual('۳٫۲۰', '3.20'), bilingual('۳٫۲۵', '3.25'), bilingual('۳٫۸۵', '3.85'), bilingual('۳٫۰۵', '3.05')],
        [ratio, calculate, calculate, bilingual('۰٫۸۱', '0.81'), bilingual('۰٫۷۲', '0.72')],
      ],
    },
    steps: [
      {
        title: bilingual('محاسبه تغییر حجم', 'Calculate the volume change'),
        calculation: {
          label: bilingual('حجم بازدمی اجباری در ثانیه اول (Forced Expiratory Volume in One Second) نسبت به پیش از دارو چند درصد افزایش یافته است؟ با یک رقم اعشار بنویسید.', 'By what percentage did forced expiratory volume in one second increase from the pre-bronchodilator value? Round to one decimal place.'),
          unit: bilingual('درصد', '%'),
          answer: 14.4,
          tolerance: 0.05,
          hint: bilingual('ابتدا اختلاف دو حجم را حساب کنید. آن را بر حجم پیش از دارو تقسیم و در ۱۰۰ ضرب کنید.', 'Subtract the pre-bronchodilator volume from the post-bronchodilator volume. Divide the difference by the pre-bronchodilator volume and multiply by 100.'),
          solution: bilingual('اختلاف ۰٫۲۶ لیتر است. ۰٫۲۶ تقسیم بر ۱٫۸۰، ضرب در ۱۰۰، برابر ۱۴٫۴ درصد است.', 'The difference is 0.26 liters. Dividing 0.26 by 1.80 and multiplying by 100 gives 14.4%.'),
        },
        prompt: bilingual('کدام عبارت، تغییر حجم ثانیه اول و نسبت پس از دارو را درست توصیف می‌کند؟', 'Which statement correctly combines the first-second volume change with the post-bronchodilator ratio?'),
        choices: [
          choice('حجم ۲۶۰ میلی‌لیتر زیاد شده و نسبت به حد طبیعی برگشته است.', 'Volume increased by 260 milliliters and the ratio normalized.',
            'تغییر حجم درست است. ۲٫۰۶ ÷ ۳٫۲۵ حدود ۰٫۶۳ است و هنوز زیر حد پایین طبیعی (Lower Limit of Normal) یعنی ۰٫۷۲ قرار دارد. بهتر شدن یک حجم لزوماً به معنای طبیعی شدن نسبت نیست.',
            'The volume change is correct. But 2.06 ÷ 3.25 gives about 0.63, still below the lower limit of normal of 0.72. An improved volume need not normalize the ratio.'),
          choice('حجم ۲۶۰ میلی‌لیتر زیاد شده و نسبت پس از دارو حدود ۰٫۶۳ است.', 'Volume increased by 260 milliliters and the post-bronchodilator ratio is about 0.63.',
            '۲٫۰۶ منهای ۱٫۸۰ برابر ۰٫۲۶ لیتر یا ۲۶۰ میلی‌لیتر است. نسبت از حدود ۰٫۵۶ به ۰٫۶۳ رسیده است. این مانور هم بهبود حجم را نشان می‌دهد و هم ادامه محدودیت جریان بازدمی (Expiratory Airflow Limitation) را.',
            '2.06 minus 1.80 is 0.26 liters, or 260 milliliters. The ratio rose from about 0.56 to 0.63. This maneuver shows both an improved volume and residual expiratory airflow limitation.'),
          choice('حجم ۵۰ میلی‌لیتر زیاد شده و نسبت همچنان حدود ۰٫۵۶ است.', 'Volume increased by 50 milliliters and the ratio is still about 0.56.',
            '۵۰ میلی‌لیتر اختلاف ردیف ظرفیت حیاتی اجباری (Forced Vital Capacity) است. ۰٫۵۶ هم نسبت پیش از دارو است. برای گزارش پس از دارو، صورت و مخرج را از ستون پس از دارو بخوانید.',
            'Fifty milliliters is the change in the forced vital capacity row. And 0.56 is the pre-bronchodilator ratio. For the post-bronchodilator report, use a numerator and denominator from the post-bronchodilator column.'),
        ],
        correct: 1,
      },
      {
        title: bilingual('تفسیر دو آستانه', 'Interpret two thresholds'),
        prompt: bilingual(
          'با وجود علائم متغیر، معیار تشخیصی بزرگسال در راهبرد جهانی آسم (Global Initiative for Asthma) و معیار گزارش پاسخ آزمایشگاهی چه نتیجه‌ای می‌دهند؟',
          'With variable symptoms, how do the Global Initiative for Asthma adult diagnostic criterion and the technical reporting criterion compare here?',
        ),
        choices: [
          choice('معیار راهبرد آسم برقرار است. تغییر هیچ‌یک از دو حجم از ۱۰٪ مقدار پیش‌بینی‌شده فراتر نرفته است.', 'The asthma strategy criterion is met. Neither volume change exceeds 10% of its predicted value.',
            'برای بزرگسال، افزایش حداقل ۱۲٪ نسبت به پایه و حداقل ۲۰۰ میلی‌لیتر در حجم ثانیه اول یا ظرفیت حیاتی اجباری کفایت می‌کند. اینجا ۱۴٫۴٪ و ۲۶۰ میلی‌لیتر است. در استاندارد انجمن تنفسی اروپا و انجمن توراکس آمریکا (European Respiratory Society / American Thoracic Society)، مخرج مقدار پیش‌بینی‌شده است. تغییرها ۰٫۲۶ ÷ ۳٫۱۰ یعنی ۸٫۴٪ و ۰٫۰۵ ÷ ۳٫۸۵ یعنی ۱٫۳٪ هستند.',
            'For adults, a rise of at least 12% from baseline and at least 200 milliliters in either forced expiratory volume in one second or forced vital capacity qualifies. Here it is 14.4% and 260 milliliters. The European Respiratory Society / American Thoracic Society reporting standard uses predicted values as denominators. The changes are 0.26 ÷ 3.10 = 8.4% and 0.05 ÷ 3.85 = 1.3%.'),
          choice('هر دو معیار برقرارند چون ۱۴٫۴ از ۱۰ بزرگ‌تر است.', 'Both criteria are met because 14.4 is greater than 10.',
            '۱۴٫۴٪ با تقسیم بر حجم پایه یعنی ۱٫۸۰ محاسبه شد. برای معیار آزمایشگاهی باید بر ۳٫۱۰ تقسیم کنید. تغییر ۸٫۴٪ از مقدار پیش‌بینی‌شده به آستانه بیش از ۱۰٪ نمی‌رسد.',
            'The 14.4% used the baseline denominator of 1.80. Use 3.10 for the technical reporting criterion. The 8.4% change relative to predicted does not cross the greater-than-10% threshold.'),
          choice('چون نسبت پس از دارو پایین مانده، آسم رد می‌شود.', 'The residual low ratio rules out asthma.',
            'علائم متغیر و افزایش مستند ۲۶۰ میلی‌لیتر و ۱۴٫۴٪ از مقدار پایه، از آسم پشتیبانی می‌کنند. طبیعی شدن کامل نسبت در همان جلسه الزامی نیست. اگر محدودیت جریان پابرجا بماند، مواجهه شغلی و سایر علل را در پیگیری بررسی کنید.',
            'Variable symptoms and the documented gain of 260 milliliters and 14.4% from baseline support asthma. Full normalization at this visit is not required. If airflow limitation persists, revisit occupational exposure and competing causes.'),
        ],
        correct: 0,
      },
      {
        title: bilingual('تصمیم در ویزیت پایدار', 'Decide at the stable visit'),
        update: bilingual(
          'در چهار هفته اخیر بیشتر روزها علامت داشته، هفته‌ای دو شب بیدار شده و دویدن را کنار گذاشته است. میان شیفت کاری و تعطیلات تفاوت واضحی گزارش نمی‌کند. هنوز هیچ داروی کنترل‌کننده مصرف نکرده است.',
          'Over the past four weeks the patient has had symptoms most days, awakened twice weekly and stopped running. There is no clear difference between workdays and time off. No controller medication has yet been used.',
        ),
        prompt: bilingual('چگونه وضعیت امروز را ثبت می‌کنید و درمان را شروع می‌کنید؟', 'How would you document the current state and initiate treatment?'),
        choices: [
          choice('همین حجم ثانیه اول برای تشخیص آسم شدید (Severe Asthma) و شروع داروی زیستی کافی است.', 'This first-second volume establishes severe asthma and justifies a biologic.',
            'بیمار هنوز درمان کنترل‌کننده نگرفته است. شدت آسم (Asthma Severity) پس از چند ماه و بر پایه درمان لازم برای کنترل ارزیابی می‌شود. در حال حاضر علائم، خطر تشدید و عملکرد ریه را ثبت کنید. پیش از برچسب آسم شدید باید درمان، پایبندی و روش استفاده از دستگاه بهینه شوند.',
            'No controller has been tried. Asthma severity is assessed retrospectively after several months, based on the treatment needed for control. Record symptoms, exacerbation risk and lung function now. Treatment, adherence and technique need optimization before assigning severe asthma.'),
          choice('فقط گشادکننده کوتاه‌اثر هنگام علامت بدهیم و تا حمله بعدی صبر کنیم.', 'Use only a short-acting bronchodilator as needed and wait for an attack.',
            'بیدار شدن شبانه، محدود شدن فعالیت و افت عملکرد ریه نشان می‌دهند بیمار هم به کنترل علائم و هم کاهش خطر حمله نیاز دارد. درمان حاوی کورتیکواستروئید استنشاقی (Inhaled Corticosteroid)، آموزش دستگاه و برنامه مکتوب اقدام را از اکنون در نظر بگیرید.',
            'Night waking, activity limitation and low lung function warrant both symptom control and exacerbation prevention. Begin an inhaled corticosteroid-containing regimen, teach inhaler use and provide a written action plan now.'),
          choice('کنترل فعلی ناکافی است. درمان نگهدارنده حاوی کورتیکواستروئید استنشاقی (Inhaled Corticosteroid) را با برنامه رهایی از علائم و پیگیری شروع کنیم.', 'Current control is poor. Start inhaled corticosteroid-containing maintenance therapy with a reliever plan and follow-up.',
            'علائم روزانه مکرر، بیداری شبانه و محدود شدن فعالیت سه نشانه کنترل ناکافی‌اند. برای این بیمار درمان‌نگرفته با بیداری هفتگی و حجم ثانیه اول حدود ۵۸٪ مقدار پیش‌بینی‌شده، در مسیر ترجیحی می‌توان از پله ۴ شروع کرد. از فرآورده مناسب کورتیکواستروئید استنشاقی و فورموترول (Inhaled Corticosteroid–Formoterol) با دوز نگهدارنده متوسط و برای تسکین هنگام علامت استفاده می‌شود. روش مصرف را ببینید و زمان بازبینی و برنامه اقدام را تعیین کنید.',
            'Frequent daytime symptoms, night waking and activity limitation indicate poor control. For this treatment-naïve adult with weekly night waking and a first-second volume of about 58% of predicted, consider starting at preferred Track 1 Step 4. Use a suitable inhaled corticosteroid–formoterol product for medium-dose maintenance and as-needed relief. Observe inhaler technique and agree on a review date and written action plan.'),
        ],
        correct: 2,
      },
      {
        title: bilingual('بازگشت بیمار با علائم تازه', 'Respond to a change in condition'),
        update: bilingual(
          'چند هفته بعد، پس از عفونت تنفسی در درمانگاه حاضر می‌شود. فقط تک‌کلمه حرف می‌زند، از عضلات فرعی تنفس استفاده می‌کند و اشباع اکسیژن با پالس‌اکسی‌متر (Pulse Oximetry) در هوای اتاق ۸۸٪ است.',
          'Several weeks later, after a respiratory infection, the patient arrives at the clinic speaking in single words and using accessory muscles. Oxygen saturation by pulse oximetry on room air is 88%.',
        ),
        prompt: bilingual('کدام اقدام در همان لحظه اولویت دارد؟', 'Which action takes priority immediately?'),
        choices: [
          choice('برای تعیین درجه افت، ابتدا مانور بازدم اجباری را سه بار تکرار کنیم.', 'First repeat three forced expiratory maneuvers to grade the fall in lung function.',
            'اشباع ۸۸٪ و تک‌کلمه حرف زدن شواهد حمله شدید (Severe Exacerbation) هستند. تکرار مانور، درمان و انتقال فوری را عقب می‌اندازد. شدت خطر کنونی را از وضعیت بالینی بسنجید.',
            'An oxygen saturation of 88% and speech limited to single words indicate a severe exacerbation. Repeated forced maneuvers would delay immediate treatment and transfer. Assess current danger from the clinical presentation.'),
          choice('انتقال اورژانسی و درمان حمله شدید آسم (Severe Asthma Exacerbation) را هم‌زمان آغاز کنیم.', 'Arrange immediate transfer to acute care and start treatment for a severe asthma exacerbation at the same time.',
            'هم‌زمان با درخواست انتقال، آگونیست بتا۲ کوتاه‌اثر استنشاقی (Short-acting Beta₂-agonist)، ایپراتروپیوم استنشاقی (Ipratropium) در صورت دسترسی و کورتیکواستروئید سیستمیک (Systemic Corticosteroid) طبق پروتکل بدهید. اکسیژن کنترل‌شده (Controlled Oxygen) را برای اشباع هدف ۹۲ تا ۹۵٪ در این بزرگسال تنظیم کنید. پاسخ درمانی و سطح هوشیاری را پیوسته بسنجید.',
            'While arranging transfer, give an inhaled short-acting beta₂-agonist, inhaled ipratropium if available and systemic corticosteroids according to protocol. Titrate controlled oxygen to a target saturation of 92–95% in this adult. Reassess response and level of consciousness frequently.'),
          choice('داروی نگهدارنده را بیشتر کنیم و فردا بیمار را ببینیم.', 'Increase maintenance treatment and review tomorrow.',
            'تغییر درمان نگهدارنده در پیگیری اهمیت دارد. با اشباع ۸۸٪ در هوای اتاق و ناتوانی در بیان جمله، تأخیر تا فردا خطرناک است. ابتدا حمله حاد را درمان و انتقال را هماهنگ کنید.',
            'Maintenance treatment merits review at follow-up. At 88% saturation on room air with inability to speak in sentences, waiting until tomorrow is unsafe. Treat the acute attack and arrange transfer immediately.'),
        ],
        correct: 1,
      },
    ],
    takeaway: bilingual(
      'در گزارش پاسخ به دارو، تغییر حجمی، مخرج درصد و معیار مورد استفاده را بنویسید. در ویزیت پایدار، کنترل علائم و خطر را بسنجید. هنگام حمله شدید، درمان و انتقال را بر اندازه‌گیری مجدد مقدم کنید.',
      'When reporting bronchodilator response, state the volume change, percentage denominator and criterion used. Assess control and risk at stable visits. During a severe attack, prioritize treatment and transfer over repeat measurement.',
    ),
  },
  {
    id: 'dry-cough',
    refs: ['technique', 'interpretation', 'volumes', 'dlco', 'ild'],
    reading: bilingual(
      'برای کیفیت مانور، جدول ۷ استاندارد اسپیرومتری ۲۰۱۹ را ببینید. شکل ۱۰ استاندارد تفسیر ۲۰۲۲ به حجم‌های ریه و جدول ۴ و بخش نینتدانیب راهنمای فیبروز ریوی ۲۰۲۲ به تعریف و درمان فیبروز پیشرونده می‌پردازند.',
      'See Table 7 of the 2019 spirometry standard for maneuver quality, Figure 10 of the 2022 interpretation standard for lung volumes, and Table 4 and the nintedanib section of the 2022 pulmonary fibrosis guideline for progression and treatment.',
    ),
    title: bilingual('سرفه خشک در پیاده‌روی روزانه', 'A dry cough on daily walks'),
    patient: bilingual(
      'زن ۵۸ ساله‌ای از شش ماه سرفه خشک (Dry Cough) و تنگی نفس هنگام پیاده‌روی می‌گوید. در قاعده هر دو ریه کراکل ظریف (Fine Crackles) شنیده می‌شود. در هر سه مانور، شروع بازدم خوب و ثانیه اول بدون سرفه بوده است. بیمار حدود ثانیه دوم، درحالی‌که جریان بازدمی ادامه داشته، لب‌هایش را از دهانه دستگاه برداشته است.',
      'A 58-year-old woman reports six months of dry cough and breathlessness on daily walks. Fine crackles are audible at both lung bases. All three blows had a good start and no first-second cough. On each, she released the mouthpiece at about two seconds while expiratory flow was still ongoing.',
    ),
    report: {
      columns: [
        measurement,
        bilingual('مانور اول', 'Maneuver 1'),
        bilingual('مانور دوم', 'Maneuver 2'),
        bilingual('مانور سوم', 'Maneuver 3'),
        predicted,
        lowerLimit,
      ],
      rows: [
        [firstSecond, bilingual('۲٫۰۴', '2.04'), bilingual('۲٫۱۰', '2.10'), bilingual('۲٫۰۸', '2.08'), bilingual('۳٫۱۵', '3.15'), bilingual('۲٫۳۵', '2.35')],
        [vitalCapacity, bilingual('۲٫۱۴', '2.14'), bilingual('۲٫۵۶', '2.56'), bilingual('۲٫۲۵', '2.25'), bilingual('۴٫۰۰', '4.00'), bilingual('۳٫۰۰', '3.00')],
      ],
    },
    steps: [
      {
        title: bilingual('اعتبار مانور', 'Check maneuver quality'),
        prompt: bilingual('پیش از نام‌گذاری الگو، چه چیزی را می‌توانید گزارش کنید؟', 'Before naming a pattern, what can you report?'),
        choices: [
          choice('بزرگ‌ترین ظرفیت حیاتی زیر حد مرجع است؛ محدودیت (Restriction) قطعی است.', 'The largest vital capacity is below the reference limit, so restriction is confirmed.',
            'بیمار در هر سه مانور پیش از پایان بازدم دهانه را رها کرده است. ظرفیت حیاتی اجباری (Forced Vital Capacity) ممکن است کم‌برآورد شود و نسبت را کاذباً بالا ببرد. پس از آموزش، آزمون را تکرار کنید. حتی ظرفیت حیاتی پایینِ معتبر هم برای تأیید محدودیت کافی نیست.',
            'She released the mouthpiece before completing all three expirations. Forced vital capacity can be underestimated, artificially raising the ratio. Coach and repeat. Even a technically satisfactory low vital capacity alone cannot establish restriction.'),
          choice('با هر مانور کوتاه، حجم ثانیه اول هم همیشه غیرقابل‌استفاده است.', 'A short maneuver always makes the first-second volume unusable.',
            'ایراد مشاهده‌شده بعد از ثانیه اول رخ داده است. شروع مناسب، ثانیه اول بدون سرفه و فاصله ۰٫۰۲ لیتر بین دو حجم اول برتر، امکان گزارش حجم ثانیه اول را با بررسی سایر معیارها می‌دهد. اعتبار هر شاخص را جدا بسنجید.',
            'The observed fault occurred after the first second. A good start, no first-second cough and a 0.02-liter difference between the two best first-second volumes can support reporting that index, subject to the other criteria. Assess each index separately.'),
          choice('حجم ثانیه اول ممکن است قابل‌استفاده باشد. برای ظرفیت حیاتی و نسبت، مانور را با آموزش تکرار کنیم.', 'The first-second volume may be usable. Coach and repeat before interpreting vital capacity or the ratio.',
            'قطع بازدم در حین جریان، ظرفیت حیاتی اجباری (Forced Vital Capacity) را مخدوش می‌کند. اختلاف دو مقدار برتر آن ۰٫۳۱ لیتر است و از حد تکرارپذیری بزرگسال یعنی ۰٫۱۵ لیتر بیشتر است. زمان کوتاه به‌تنهایی ملاک رد نیست. اینجا جدا شدن لب و ادامه جریان مستقیماً مشاهده شده‌اند.',
            'Stopping while flow continues compromises forced vital capacity. Its two largest values differ by 0.31 liters, exceeding the adult repeatability limit of 0.15 liters. Duration alone is insufficient to reject a maneuver. Here the broken seal and ongoing flow were directly observed.'),
        ],
        correct: 2,
      },
      {
        title: bilingual('انتخاب آزمون تکمیلی', 'Choose the next test'),
        update: bilingual(
          'پس از اصلاح روش، سه مانور پذیرفتنی و تکرارپذیر به دست آمد. حجم بازدمی اجباری در ثانیه اول (Forced Expiratory Volume in One Second) برابر ۲٫۲۲ لیتر و ظرفیت حیاتی اجباری (Forced Vital Capacity) برابر ۲٫۶۴ لیتر است. حد پایین طبیعی نسبت آن‌ها ۰٫۶۹ است.',
          'After coaching, three acceptable and repeatable maneuvers are obtained. Forced expiratory volume in one second is 2.22 liters and forced vital capacity is 2.64 liters. The lower limit of normal for their ratio is 0.69.',
        ),
        prompt: bilingual('اکنون کدام آزمون پرسش فیزیولوژیک اصلی را پاسخ می‌دهد؟', 'Which test now resolves the main physiologic question?'),
        choices: [
          choice('از آنجا که نسبت بالای حد مرجع است، آزمون را طبیعی گزارش کنیم.', 'Report normal lung function because the ratio is above its reference limit.',
            'نسبت ۲٫۲۲ ÷ ۲٫۶۴ حدود ۰٫۸۴ است، اما ظرفیت حیاتی ۲٫۶۴ لیتر از حد پایین طبیعی ۳٫۰۰ لیتر کمتر است. بهتر شدن مانور، این یافته پایدار را برطرف نکرده است.',
            'The ratio 2.22 ÷ 2.64 is about 0.84, but vital capacity of 2.64 liters is below its 3.00-liter lower limit. Correcting technique did not eliminate that abnormality.'),
          choice('ظرفیت کل ریه (Total Lung Capacity) را با اندازه‌گیری معتبر حجم‌های ریه بسنجیم.', 'Measure total lung capacity using a validated lung-volume test.',
            'نسبت حفظ‌شده و ظرفیت حیاتی پایین احتمال محدودیت را مطرح می‌کنند. ظرفیت کل ریه زیر حد پایین طبیعی آن را تأیید می‌کند. اسپیرومتری (Spirometry) به‌تنهایی حجم باقیمانده در ریه را اندازه نمی‌گیرد.',
            'A preserved ratio and low vital capacity raise the possibility of restriction. Total lung capacity below its lower limit confirms it. Spirometry alone does not measure the volume remaining in the lungs.'),
          choice('با یک جریان بازدمی بیشینه (Peak Expiratory Flow) محدودیت را تأیید کنیم.', 'Confirm restriction with a peak expiratory flow measurement.',
            'جریان بازدمی بیشینه به تلاش بیمار و جریان راه هوایی بستگی دارد. برای پاسخ به پرسش «مجموع حجم هوای ریه کم شده؟» باید ظرفیت کل ریه (Total Lung Capacity) اندازه‌گیری شود.',
            'Peak expiratory flow depends on effort and airway flow. To answer whether the total volume of air in the lungs is reduced, measure total lung capacity.'),
        ],
        correct: 1,
      },
      {
        title: bilingual('از الگو به علت', 'Move from pattern to cause'),
        update: bilingual(
          'ظرفیت کل ریه (Total Lung Capacity) برابر ۳٫۹۰ لیتر و حد پایین طبیعی آن ۴٫۸۰ لیتر است. نمره استاندارد ظرفیت انتشار مونوکسیدکربن (Diffusing Capacity for Carbon Monoxide) پس از تعدیل برای هموگلوبین، منفی ۲٫۱ است. بیمار سال‌ها در منزل پرنده نگه داشته است.',
          'Total lung capacity is 3.90 liters with a lower limit of 4.80 liters. The hemoglobin-adjusted diffusing capacity for carbon monoxide has a z-score of −2.1. She has kept birds at home for years.',
        ),
        prompt: bilingual('کدام جمع‌بندی و ارزیابی بعدی را انتخاب می‌کنید؟', 'What is your integrated interpretation and next evaluation?'),
        choices: [
          choice('محدودیت تأیید شده است. مواجهه‌ها و علل خودایمنی را مرور کنیم و تصویربرداری مقطعی با وضوح بالا (High-resolution Computed Tomography) بگیریم.', 'Restriction is confirmed. Review exposures and autoimmune causes and obtain high-resolution computed tomography.',
            '۳٫۹۰ کمتر از ۴٫۸۰ است. اختلال انتقال گاز همراه کراکل و مواجهه با پرندگان، بیماری بینابینی ریه (Interstitial Lung Disease) و پنومونیت حساسیتی (Hypersensitivity Pneumonitis) را مطرح می‌کند. تشخیص علت به الگوی تصویربرداری و تلفیق سابقه مواجهه، داروها و یافته‌های بالینی نیاز دارد.',
            '3.90 is below 4.80. Impaired gas transfer with crackles and bird exposure raises concern for interstitial lung disease, including hypersensitivity pneumonitis. Determining the cause requires imaging and integration of exposure, drug and clinical histories.'),
          choice('تماس با پرنده برای تأیید پنومونیت حساسیتی (Hypersensitivity Pneumonitis) و شروع درمان کافی است.', 'The bird exposure establishes hypersensitivity pneumonitis and is enough to start disease-specific treatment.',
            'تماس با پرنده یک سرنخ علت‌شناختی مهم است. فیبروز مرتبط با بیماری بافت همبند (Connective Tissue Disease) و سایر علل می‌توانند همین تغییرات عملکردی را بدهند. نوع و شدت مواجهه، تصاویر و ارزیابی چندتخصصی را کنار هم بگذارید.',
            'Bird exposure is an important etiologic clue. Connective tissue disease-associated fibrosis and other causes can produce the same physiology. Integrate the exposure details, imaging and multidisciplinary assessment.'),
          choice('نسبت بالای ۰٫۷۰ بیماری ریوی مهم را رد می‌کند؛ فقط پیگیری علائم کافی است.', 'A ratio above 0.70 excludes important lung disease, so symptom follow-up alone is sufficient.',
            'نسبت حفظ‌شده در اختلال محدودیتی شایع است. ظرفیت کل ریه زیر حد مرجع، انتقال گاز کاهش‌یافته، کراکل و تنگی نفس پیشرونده دلایل مستقیم برای ادامه بررسی هستند.',
            'A preserved ratio is common in restriction. Low total lung capacity, impaired gas transfer, crackles and progressive breathlessness are direct reasons to investigate further.'),
        ],
        correct: 0,
      },
      {
        title: bilingual('تفسیر تغییر سریالی', 'Interpret serial change'),
        update: bilingual(
          'تیم بیماری‌های بینابینی ریه، پنومونیت حساسیتی فیبروتیک (Fibrotic Hypersensitivity Pneumonitis) را تأیید کرده و مواجهه با پرنده قطع شده است. پس از ۹ ماه، با آزمون‌های هم‌کیفیت، ظرفیت حیاتی اجباری از ۶۶٪ به ۵۹٪ مقدار پیش‌بینی‌شده رسیده است. تنگی نفس بدتر شده و اتساع کششی برونش‌ها (Traction Bronchiectasis) در تصاویر بیشتر شده است. تیم، عفونت، نارسایی قلب و توضیح جایگزین دیگری برای این تغییرات نیافته است.',
          'The interstitial lung disease team confirmed fibrotic hypersensitivity pneumonitis and bird exposure was removed. Nine months later, comparable high-quality tests show forced vital capacity falling from 66% to 59% of predicted. Breathlessness has worsened and imaging shows increased traction bronchiectasis. The team finds no infection, heart failure or other alternative explanation for these changes.',
        ),
        calculation: {
          label: bilingual('مقدار افت مطلق ظرفیت حیاتی اجباری (Forced Vital Capacity) چند واحد درصد از مقدار پیش‌بینی‌شده است؟ اندازه افت را به صورت عدد صحیح مثبت بنویسید.', 'What is the absolute fall in forced vital capacity in percentage points of predicted? Enter the magnitude as a positive whole number.'),
          unit: bilingual('واحد درصد', 'percentage points'),
          answer: 7,
          tolerance: 0,
          hint: bilingual('دو درصد پیش‌بینی‌شده را مستقیماً از هم کم کنید. برای افت مطلق بر عدد پایه تقسیم نمی‌کنیم.', 'Subtract the two percentages of predicted directly. An absolute fall does not use a baseline denominator.'),
          solution: bilingual('۶۶ منهای ۵۹ برابر ۷ واحد درصد از مقدار پیش‌بینی‌شده است.', '66 minus 59 gives a fall of 7 percentage points of predicted.'),
        },
        prompt: bilingual('این روند چه تغییری در تصمیم درمانی می‌دهد؟', 'How should this trajectory change management?'),
        choices: [
          choice('برای تشخیص پیشرفت، باید یک سال کامل بگذرد؛ تا آن زمان صبر کنیم.', 'A full year must elapse before progression can be diagnosed, so wait.',
            'معیار «در سال گذشته» یک بازه مشاهده است. افت مطلق ۷ واحد درصد، بدتر شدن علائم و پیشرفت تصویری در ۹ ماه همین بازه را برآورده می‌کنند. ارزیابی درمان را می‌توان اکنون انجام داد.',
            '“Within the past year” defines an observation window. A 7-percentage-point fall, worsening symptoms and radiologic progression over nine months already fall in that window. Reassess treatment now.'),
          choice('پیشرفت به این معناست که تشخیص به فیبروز ریوی ایدیوپاتیک (Idiopathic Pulmonary Fibrosis) تبدیل شده است.', 'Progression means the diagnosis has changed to idiopathic pulmonary fibrosis.',
            'علت تأییدشده همچنان پنومونیت حساسیتی فیبروتیک (Fibrotic Hypersensitivity Pneumonitis) است. پیشرفت فیبروز رفتار بیماری را توصیف می‌کند. تغییر علت‌شناسی نیازمند شواهد مستقل است.',
            'The confirmed cause remains fibrotic hypersensitivity pneumonitis. Progression describes the behavior of fibrosis. Reclassifying the underlying cause would require independent evidence.'),
          choice('معیارهای فیبروز ریوی پیشرونده (Progressive Pulmonary Fibrosis) برقرارند. درمان استاندارد و گزینه‌های ضد فیبروز را با تیم تخصصی بازبینی کنیم.', 'Criteria for progressive pulmonary fibrosis are met. Review standard management and antifibrotic options with the specialist team.',
            'در بیماری فیبروتیک غیر از فیبروز ریوی ایدیوپاتیک، دست‌کم دو حوزه از سه حوزه علائم، فیزیولوژی و تصویربرداری باید طی سال گذشته بدون توضیح جایگزین بدتر شوند. این بیمار هر سه را دارد. افت مطلق ظرفیت حیاتی اجباری حداقل ۵ واحد درصد یک معیار فیزیولوژیک است. پس از پیشرفت با وجود مدیریت استاندارد، نینتدانیب (Nintedanib) یکی از گزینه‌های پیشنهادی مشروط است. منع مصرف، عوارض و ترجیح بیمار را مرور کنید.',
            'In fibrotic interstitial lung disease other than idiopathic pulmonary fibrosis, at least two of symptoms, physiology and imaging must worsen within the past year without another explanation. She meets all three. An absolute forced vital capacity decline of at least 5 percentage points is one physiologic criterion. After progression despite standard management, nintedanib is one conditionally recommended option. Review contraindications, adverse effects and patient preferences.'),
        ],
        correct: 2,
      },
    ],
    takeaway: bilingual(
      'در یک گزارش سریالی ابتدا کیفیت هر مانور، سپس ظرفیت کل ریه، علت زمینه‌ای و در پایان تغییرات علائم، حجم و تصویربرداری را بنویسید. آستانه افت را همراه بازه زمانی و واحد درصد ثبت کنید.',
      'For a serial report, document maneuver quality, total lung capacity, the underlying cause, and changes in symptoms, volume and imaging. State the time window and percentage-point units when reporting decline.',
    ),
  },
];
