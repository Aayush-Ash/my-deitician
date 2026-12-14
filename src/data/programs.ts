import type { ConcernIconType } from '@/components/ConcernIconSvg';

export interface Program {
  id: string;
  slug: string;
  topic: string;
  name: string;
  title: string;
  tag?: string;
  roman: string;
  categoryPill: string;
  icon: ConcernIconType;
  iconType: 'scale' | 'hormone' | 'maternity' | 'kids' | 'skin' | 'holistic';
  line: string;
  shortDesc: string;
  longDesc: string;
  heroSummary: string;
  who: string;
  conds: string[];
  keys: string;
  helps: string[];
  includes: string[];
  forYouIf: string[];
  focusAreas: { title: string; detail: string }[];
  howItWorks: { step: string; title: string; detail: string }[];
  aboutFeesNote: string;
  relatedArticleSlugs: string[];
  faqs: { q: string; a: string }[];
  doc?: boolean;
  image: string;
}

export const ABOUT_FEES_COPY =
  'Fees are shared transparently after the first conversation—once Lovneet’s care team understands your needs, nothing is billed before you agree.';

const DEFAULT_STEPS = [
  {
    step: '1',
    title: 'She listens first',
    detail: 'Your history, reports, routine and the food you grew up with.',
  },
  {
    step: '2',
    title: 'A plan for your kitchen',
    detail: 'Real Indian meals, matched to your body and your day.',
  },
  {
    step: '3',
    title: 'She stays with you',
    detail: 'Regular check-ins, with your plan adjusted as you change.',
  },
  {
    step: '4',
    title: 'Change that lasts',
    detail: 'Habits you keep long after you stop needing her.',
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 'womens-health',
    slug: 'womens-health',
    topic: "Women's health",
    name: "Women's health",
    title: "Women's health",
    roman: 'I',
    categoryPill: 'CARE PROGRAM I',
    icon: 'women',
    iconType: 'hormone',
    line: 'Food that steadies your hormones, from first periods to menopause.',
    shortDesc: 'Food that steadies your hormones, from first periods to menopause.',
    longDesc:
      'Women dealing with hormone changes at any age, whether it shows up as cycles, skin, weight or energy.',
    heroSummary:
      'Clinical nutrition for PCOS, PCOD, thyroid, fertility, anemia, and perimenopause.',
    who: 'Women dealing with hormone changes at any age, whether it shows up as cycles, skin, weight or energy.',
    conds: [
      'PCOS & PCOD',
      'Thyroid',
      'Irregular periods',
      'Trying to conceive',
      'Menopause',
      'Anaemia',
    ],
    keys: 'pcos pcod hormones hormonal thyroid hypothyroid hyperthyroid periods cycle fertility ivf conceive menopause perimenopause anaemia anemia iron acne hair fall women female',
    helps: [
      'Meals that balance blood sugar, the base of most hormone problems',
      'A plan that works with your cycle, your reports and your medicines',
      'Skin, hair, energy and cycles tracked along the way',
    ],
    includes: [
      'Meals that balance blood sugar, the base of most hormone problems',
      'A plan that works with your cycle, your reports and your medicines',
      'Skin, hair, energy and cycles tracked along the way',
    ],
    forYouIf: [
      'You are navigating PCOS, PCOD, thyroid changes, or irregular cycles',
      'You want steady energy without giving up everyday Indian meals',
    ],
    focusAreas: [
      {
        title: 'PCOS & Insulin Balance',
        detail: 'Stabilizing post-meal glucose and androgen load naturally.',
      },
      {
        title: 'Thyroid & Energy',
        detail: 'Medication spacing, ferritin stores, selenium and zinc care.',
      },
      {
        title: 'Perimenopause & Cycles',
        detail: 'Hormone-clearing fiber, sleep rhythm, and protein stability.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: [
      'pcos-diet-normal-indian-day',
      'what-pcos-actually-is',
      'insulin-link-pcos-plans-miss',
    ],
    faqs: [
      {
        q: 'Can nutrition work alongside prescribed thyroid or PCOS medication?',
        a: 'Yes—meals and timing are planned directly around your medicines and reports.',
      },
    ],
    image: '/img/prog-5.jpg',
  },
  {
    id: 'weight-loss',
    slug: 'weight-loss',
    topic: 'Weight loss',
    name: 'Weight loss',
    title: 'Weight loss',
    roman: 'II',
    categoryPill: 'CARE PROGRAM II',
    icon: 'weight',
    iconType: 'scale',
    line: 'Slow, steady loss your body can hold on to.',
    shortDesc: 'Slow, steady loss your body can hold on to.',
    longDesc:
      'Anyone who has lost weight before and watched it come back, or who doesn’t know where to start.',
    heroSummary:
      'Steady, muscle-preserving weight care rooted in Indian kitchens without crash diets.',
    who: "Anyone who has lost weight before and watched it come back, or who doesn't know where to start.",
    conds: [
      'Weight gain',
      'Obesity',
      'Insulin resistance',
      'Weight-loss plateau',
      'Emotional eating',
      'Belly fat',
    ],
    keys: 'weight loss lose fat obesity obese overweight bmi belly insulin resistance plateau cravings emotional eating metabolism',
    helps: [
      'Indian meals that keep you full, with no food groups banned',
      'Habits built around your work, travel and family meals',
      'Inches, energy, sleep and reports tracked, not just the scale',
    ],
    includes: [
      'Indian meals that keep you full, with no food groups banned',
      'Habits built around your work, travel and family meals',
      'Inches, energy, sleep and reports tracked, not just the scale',
    ],
    forYouIf: [
      'You have lost weight before and watched it bounce back',
      'You want habits that survive workdays, travel, and family dinners',
    ],
    focusAreas: [
      {
        title: 'Satiety & Blood Sugar',
        detail: 'High-fiber Indian plates so hunger never drives rebounds.',
      },
      {
        title: 'Metabolic Resilience',
        detail: 'Addressing insulin resistance and thyroid efficiency together.',
      },
      {
        title: 'Travel & Real Life',
        detail: 'Practical eating frameworks for restaurants, weddings, and travel.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: [
      'why-counting-calories-fails-hormonal-imbalance',
      'insulin-link-pcos-plans-miss',
    ],
    faqs: [
      {
        q: 'Do I have to give up rice or rotis?',
        a: 'No—portions and meal sequencing keep traditional staples intact.',
      },
    ],
    image: '/img/prog-1.jpg',
  },
  {
    id: 'diabetes',
    slug: 'diabetes',
    topic: 'Diabetes',
    name: 'Diabetes management',
    title: 'Diabetes management',
    roman: 'III',
    categoryPill: 'CARE PROGRAM III',
    icon: 'diabetes',
    iconType: 'holistic',
    line: "Meals that keep your sugar steady, alongside your doctor's treatment.",
    shortDesc:
      "Meals that keep your sugar steady, alongside your doctor's treatment.",
    longDesc:
      'People with prediabetes or diabetes who want to know exactly what to eat, every day, alongside their treatment.',
    heroSummary:
      'Structured glycemic nutrition alongside medical therapy for prediabetes, Type 1, Type 2, and gestational diabetes.',
    who: 'People with prediabetes or diabetes who want to know exactly what to eat, every day, alongside their treatment.',
    conds: [
      'Prediabetes',
      'Type 2 diabetes',
      'Type 1 diabetes',
      'Gestational diabetes',
      'High HbA1c',
    ],
    keys: 'diabetes diabetic sugar blood sugar glucose prediabetes type 2 type 1 hba1c insulin gestational',
    helps: [
      'Rotis, rice and sweets placed so your sugar stays steady',
      'Meal timing matched to your medicines and routine',
      'Fasting sugar and HbA1c reviewed with you over time',
    ],
    includes: [
      'Rotis, rice and sweets placed so your sugar stays steady',
      'Meal timing matched to your medicines and routine',
      'Fasting sugar and HbA1c reviewed with you over time',
    ],
    forYouIf: [
      'Your fasting glucose or HbA1c has been creeping upward',
      'You want meals synced cleanly around prescribed diabetes medications',
    ],
    focusAreas: [
      {
        title: 'Glycemic Sequencing',
        detail: 'Pairing vegetables, proteins, and traditional grains in calm ratios.',
      },
      {
        title: 'Medication Coordination',
        detail: 'Meal spacing aligned to prevent lows or post-dinner spikes.',
      },
      {
        title: 'HbA1c Tracking',
        detail: 'Reviewing real glucometer readings and lab trends together.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['insulin-link-pcos-plans-miss'],
    faqs: [
      {
        q: 'Do you ever ask clients to stop diabetes medications?',
        a: 'Never. We coordinate meals alongside your physician or endocrinologist.',
      },
    ],
    doc: true,
    image: '/img/prog-6.jpg',
  },
  {
    id: 'heart-health',
    slug: 'heart-health',
    topic: 'Heart health',
    name: 'Heart health',
    title: 'Heart health',
    roman: 'IV',
    categoryPill: 'CARE PROGRAM IV',
    icon: 'heart',
    iconType: 'holistic',
    line: 'Food that looks after your heart, without giving up the taste of home.',
    shortDesc:
      'Food that looks after your heart, without giving up the taste of home.',
    longDesc:
      'People with high cholesterol or blood pressure, a family history of heart disease, or recovering after a heart event.',
    heroSummary:
      'Cardiometabolic clinical nutrition aligned with cardiologist care for lipids and blood pressure.',
    who: 'People with high cholesterol or blood pressure, a family history of heart disease, or recovering after a heart event.',
    conds: [
      'High cholesterol',
      'High blood pressure',
      'High triglycerides',
      'After a heart attack',
      'After bypass or stent',
    ],
    keys: 'heart cardio cardiovascular cholesterol ldl hdl triglycerides blood pressure bp hypertension heart attack stent bypass angioplasty',
    helps: [
      'Everyday Indian cooking adjusted for oil, salt and fibre',
      "A plan built around your cardiologist's advice",
      'Lipids and blood pressure tracked at each review',
    ],
    includes: [
      'Everyday Indian cooking adjusted for oil, salt and fibre',
      "A plan built around your cardiologist's advice",
      'Lipids and blood pressure tracked at each review',
    ],
    forYouIf: [
      'You manage elevated LDL, triglycerides, or blood pressure',
      'You are rebuilding everyday meals after a cardiac procedure',
    ],
    focusAreas: [
      {
        title: 'Lipid & Fiber Balance',
        detail: 'Soluble fibers, cold-pressed oils, and clean kitchen swaps.',
      },
      {
        title: 'Sodium & BP Care',
        detail: 'Flavorful Indian spices replacing hidden salts gently.',
      },
      {
        title: 'Cardiologist Alignment',
        detail: 'Safe coordination around statins, thinners, and beta-blockers.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['why-counting-calories-fails-hormonal-imbalance'],
    faqs: [
      {
        q: 'Can the whole family eat the same meals?',
        a: 'Yes—flavorful Indian dishes adapt smoothly so nothing feels separate.',
      },
    ],
    doc: true,
    image: '/img/prog-1.jpg',
  },
  {
    id: 'gut-health',
    slug: 'gut-health',
    topic: 'Gut health',
    name: 'Gut & digestive health',
    title: 'Gut & digestive health',
    roman: 'V',
    categoryPill: 'CARE PROGRAM V',
    icon: 'gut',
    iconType: 'holistic',
    line: 'Calm, regular digestion, without cutting out everything you love.',
    shortDesc:
      'Calm, regular digestion, without cutting out everything you love.',
    longDesc:
      'People who feel bloated, heavy or uncomfortable after meals, or whose digestion runs their day.',
    heroSummary:
      'Root-cause gut recovery for bloating, acidity, IBS, constipation, and food tolerances.',
    who: 'People who feel bloated, heavy or uncomfortable after meals, or whose digestion runs their day.',
    conds: [
      'Bloating',
      'Acidity & reflux',
      'IBS',
      'Constipation',
      'Food intolerance',
    ],
    keys: 'gut digestion digestive bloating gas acidity acid reflux gerd ibs constipation loose motion diarrhoea intolerance lactose gluten stomach',
    helps: [
      'Find what triggers your symptoms, one step at a time',
      'Gentle foods and routines that bring digestion back to regular',
      "Symptoms logged so you can see what's changing",
    ],
    includes: [
      'Find what triggers your symptoms, one step at a time',
      'Gentle foods and routines that bring digestion back to regular',
      "Symptoms logged so you can see what's changing",
    ],
    forYouIf: [
      'Bloating, acidity, or IBS dictates every meal choice',
      'Restrictive exclusion diets have shrunk your daily menu',
    ],
    focusAreas: [
      {
        title: 'Trigger Clarity',
        detail: 'Identifying true offenders without endless food fear.',
      },
      {
        title: 'Motility & Soothing Rituals',
        detail: 'Warm meal timing, fermented curd/chaas, and gut-calming spices.',
      },
      {
        title: 'Safe Re-Introduction',
        detail: 'Expanding tolerance calmly step by step.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['gentle-gut-microbiome-protocol-bloating'],
    faqs: [
      {
        q: 'Will I have to stop eating dal or wheat permanently?',
        a: 'Rarely—preparation methods like soaking, sprouting, and timing often restore tolerance.',
      },
    ],
    image: '/img/prog-6.jpg',
  },
  {
    id: 'mother-child',
    slug: 'mother-child',
    topic: 'Mother & child',
    name: 'Mother & child nutrition',
    title: 'Mother & child nutrition',
    roman: 'VI',
    categoryPill: 'CARE PROGRAM VI',
    icon: 'mother',
    iconType: 'maternity',
    line: "From planning a pregnancy to your child's first plate, and beyond.",
    shortDesc:
      "From planning a pregnancy to your child's first plate, and beyond.",
    longDesc:
      'Couples planning a baby, mothers-to-be, new mothers and parents of growing children.',
    heroSummary:
      'Clinical nutrition across conception, pregnancy, lactation, weaning, and childhood growth.',
    who: 'Couples planning a baby, mothers-to-be, new mothers and parents of growing children.',
    conds: [
      'Planning a pregnancy',
      'Pregnancy',
      'Breastfeeding',
      "Baby's first foods",
      'Fussy eaters',
      'Growing children',
    ],
    keys: 'pregnancy pregnant prenatal postnatal postpartum breastfeeding lactation baby infant weaning first foods kids child children toddler fussy picky growth mother mom',
    helps: [
      'Nutrition for each trimester and the months after birth',
      'First foods and family meals your child will actually eat',
      'Growth, energy and iron levels checked as your child grows',
    ],
    includes: [
      'Nutrition for each trimester and the months after birth',
      'First foods and family meals your child will actually eat',
      'Growth, energy and iron levels checked as your child grows',
    ],
    forYouIf: [
      'You are pregnant, postpartum, or planning conception',
      'You want calm meal structures for infants or selective eaters',
    ],
    focusAreas: [
      {
        title: 'Prenatal & Gestational Support',
        detail: 'Iron, folate, nausea relief, and gestational glucose balance.',
      },
      {
        title: 'Postpartum & Lactation',
        detail: 'Restorative traditional Indian foods supporting milk supply and recovery.',
      },
      {
        title: 'Fussy Eating & Child Growth',
        detail: 'Battle-free family plates rich in calcium, iron, and protein.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['indian-superfoods-for-thyroid-and-energy'],
    faqs: [
      {
        q: 'Do you coordinate with prenatal vitamins?',
        a: 'Yes—diet fills absorption gaps alongside your obstetrician’s prescriptions.',
      },
    ],
    image: '/img/prog-2.jpg',
  },
  {
    id: 'critical-care',
    slug: 'critical-care',
    topic: 'Critical care & recovery',
    name: 'Critical care & recovery',
    title: 'Critical care & recovery',
    roman: 'VII',
    categoryPill: 'CARE PROGRAM VII',
    icon: 'care',
    iconType: 'holistic',
    line: 'Nutrition that helps you get your strength back after serious illness.',
    shortDesc:
      'Nutrition that helps you get your strength back after serious illness.',
    longDesc:
      'People recovering from surgery, a hospital stay or serious illness, and families caring for them at home.',
    heroSummary:
      'Hospital-grade clinical nutrition for post-surgical, oncology, and home recovery.',
    who: 'People recovering from surgery, a hospital stay or serious illness, and families caring for them at home.',
    conds: [
      'After surgery',
      'During cancer treatment',
      'After a hospital or ICU stay',
      'Unplanned weight loss',
      'Difficulty eating',
      'Tube feeding at home',
    ],
    keys: 'critical care icu hospital surgery operation recovery cancer chemotherapy chemo radiation tube feeding ryles peg malnutrition weakness appetite elderly bedridden',
    helps: [
      'Meals and supplements matched to what your body can manage right now',
      'Planned with your treating doctor and hospital team',
      'Weight, strength and appetite reviewed week by week',
    ],
    includes: [
      'Meals and supplements matched to what your body can manage right now',
      'Planned with your treating doctor and hospital team',
      'Weight, strength and appetite reviewed week by week',
    ],
    forYouIf: [
      'A loved one is rebuilding strength after ICU discharge or surgery',
      'Appetite or swallowing texture limits require gentle caloric density',
    ],
    focusAreas: [
      {
        title: 'Doctor-Aligned Protocols',
        detail: 'Seamless nutrition coordination with your treating specialists.',
      },
      {
        title: 'Strength & Appetite',
        detail: 'Small, nutrient-dense textures easy to digest through recovery.',
      },
      {
        title: 'Week-by-Week Adjustment',
        detail: 'Adapting quickly as tolerance and labs improve.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['gentle-gut-microbiome-protocol-bloating'],
    faqs: [
      {
        q: 'Can you plan feeds alongside hospital discharge notes?',
        a: 'Yes—we build directly around your treating physician and surgeon discharge plans.',
      },
    ],
    doc: true,
    image: '/img/prog-6.jpg',
  },
  {
    id: 'liver-kidney',
    slug: 'liver-kidney',
    topic: 'Liver & kidney',
    name: 'Liver & kidney care',
    title: 'Liver & kidney care',
    roman: 'VIII',
    categoryPill: 'CARE PROGRAM VIII',
    icon: 'organ',
    iconType: 'holistic',
    line: 'Careful, specific diets for the organs that filter everything you eat.',
    shortDesc:
      'Careful, specific diets for the organs that filter everything you eat.',
    longDesc:
      'People told they have fatty liver, rising liver or kidney numbers, or kidney stones.',
    heroSummary:
      'Targeted renal and hepatic clinical nutrition tuned to SGPT, SGOT, creatinine, and electrolyte labs.',
    who: 'People told they have fatty liver, rising liver or kidney numbers, or kidney stones.',
    conds: [
      'Fatty liver',
      'Chronic kidney disease',
      'Kidney stones',
      'High uric acid',
      'On dialysis',
    ],
    keys: 'liver fatty liver nafld sgpt sgot kidney renal ckd creatinine dialysis stones uric acid gout',
    helps: [
      'Protein, salt, potassium and fluids set to your reports',
      'Indian swaps so the diet still feels like home food',
      'Liver or kidney markers reviewed at each step',
    ],
    includes: [
      'Protein, salt, potassium and fluids set to your reports',
      'Indian swaps so the diet still feels like home food',
      'Liver or kidney markers reviewed at each step',
    ],
    forYouIf: [
      'You are reversing fatty liver or managing elevated uric acid / stones',
      'You need exact potassium, phosphorus, protein, and fluid limits',
    ],
    focusAreas: [
      {
        title: 'Lab-Calibrated Macros',
        detail: 'Exact potassium, sodium, and clean protein targets from your reports.',
      },
      {
        title: 'Indian Kidney-Safe Swaps',
        detail: 'Leaching methods and home flavor pairings so meals stay enjoyable.',
      },
      {
        title: 'Marker Review',
        detail: 'Coordinated alongside your nephrologist or hepatologist.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['why-counting-calories-fails-hormonal-imbalance'],
    faqs: [
      {
        q: 'Do I have to drink bland boiled meals for CKD or fatty liver?',
        a: 'No—smart spice swaps and leaching let you enjoy comforting Indian cooking safely.',
      },
    ],
    doc: true,
    image: '/img/prog-1.jpg',
  },
  {
    id: 'sports',
    slug: 'sports',
    topic: 'Sports',
    name: 'Sports & performance',
    title: 'Sports & performance',
    roman: 'IX',
    categoryPill: 'CARE PROGRAM IX',
    icon: 'sports',
    iconType: 'scale',
    line: 'The nutrition behind Commonwealth and Asian Games athletes, for your game.',
    shortDesc:
      'The nutrition behind Commonwealth and Asian Games athletes, for your game.',
    longDesc:
      'Athletes, runners and anyone training seriously, from school sport to competition.',
    heroSummary:
      'Evidence-based athletic fueling, match recovery, and travel hydration protocols.',
    who: 'Athletes, runners and anyone training seriously, from school sport to competition.',
    conds: [
      'Competitive athletes',
      'Runners & endurance',
      'Strength training',
      'Young athletes',
      'Injury recovery',
    ],
    keys: 'sports sport athlete athletes performance fitness gym training running marathon endurance muscle strength protein recovery injury cricket',
    helps: [
      'Fuel planned around training, match days and travel',
      'Recovery and hydration built into the day',
      'Energy, strength and body composition tracked through the season',
    ],
    includes: [
      'Fuel planned around training, match days and travel',
      'Recovery and hydration built into the day',
      'Energy, strength and body composition tracked through the season',
    ],
    forYouIf: [
      'You train competitively, run marathons, or play academy sport',
      'You want periodized carb/protein fueling around tournaments and travel',
    ],
    focusAreas: [
      {
        title: 'Match & Training Fuel',
        detail: 'Pre-session energy and clean post-training recovery timing.',
      },
      {
        title: 'Hydration & Electrolytes',
        detail: 'Travel and heat-climate electrolyte routines.',
      },
      {
        title: 'Season Composition',
        detail: 'Sustaining strength-to-weight balance safely without depletion.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['indian-superfoods-for-thyroid-and-energy'],
    faqs: [
      {
        q: 'Can athletes hit performance targets on Indian home food?',
        a: 'Yes—Lovneet’s national medalists fuel primarily on structured regional Indian meals.',
      },
    ],
    image: '/img/prog-5.jpg',
  },
];

export const LIFE_STAGE_PROGRAMS: Program[] = [
  {
    id: 'one-on-one',
    slug: 'one-on-one',
    topic: '1-on-1 Diet Consultation',
    name: '1-on-1 Diet Consultation',
    title: '1-on-1 Diet Consultation',
    tag: 'Primary program · For a health concern',
    roman: 'I',
    categoryPill: 'PRIMARY PROGRAM · 1-ON-1 CARE',
    icon: 'oneone',
    iconType: 'holistic',
    line: "Bring the issue that's bothering you. You get a plan made only for you, with regular check-ins and changes as you go.",
    shortDesc:
      "Bring the issue that's bothering you. You get a plan made only for you, with regular check-ins and changes as you go.",
    longDesc:
      'Anyone with a specific health concern or goal who wants a plan built around their own body, reports and routine.',
    heroSummary:
      'Personalised 1-on-1 clinical diet consultations for weight, PCOS, thyroid, diabetes, gut health, and recovery.',
    who: 'Anyone with a specific health concern or goal who wants a plan built around their own body, reports and routine.',
    conds: [
      'Weight management',
      'Diabetes & prediabetes',
      'PCOS, thyroid & hormones',
      'Heart health & cholesterol',
      'Gut health',
      'Fatty liver & kidney care',
      'Sports & fitness',
    ],
    keys: 'one on one 1 on 1 personal consultation diet plan weight loss lose fat obesity belly diabetes sugar prediabetes hba1c pcos pcod hormones thyroid periods menopause heart cholesterol bp blood pressure gut bloating acidity ibs constipation liver fatty kidney renal ckd creatinine uric acid sports athlete fitness gym running energy tiredness',
    helps: [
      'A full look at your history, reports, routine and the food you grew up with',
      'Real Indian meals matched to your body and your day',
      'Regular check-ins, with your plan adjusted as you change',
    ],
    includes: [
      'A full look at your history, reports, routine and the food you grew up with',
      'Real Indian meals matched to your body and your day',
      'Regular check-ins, with your plan adjusted as you change',
    ],
    forYouIf: [
      'You want direct guidance tailored around your lab reports and everyday routine',
    ],
    focusAreas: [
      { title: 'Root-Cause Review', detail: 'Blood work, symptoms and daily lifestyle patterns.' },
      { title: 'Home Kitchen Plans', detail: 'Indian meals built around your family table.' },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['pcos-diet-normal-indian-day'],
    faqs: [],
    doc: true,
    image: '/img/hero-lovneet.jpg',
  },
  {
    id: 'with-my-doctor',
    slug: 'with-my-doctor',
    topic: 'Work With My Doctor',
    name: 'Work With My Doctor',
    title: 'Work With My Doctor',
    tag: 'For conditions under treatment',
    roman: 'II',
    categoryPill: 'CARE PROGRAM II · CLINICAL COORDINATION',
    icon: 'care',
    iconType: 'holistic',
    line: 'For critical conditions that need your doctor and nutritionist working together.',
    shortDesc:
      'For critical conditions that need your doctor and nutritionist working together.',
    longDesc:
      'People with a condition already under treatment, such as kidney disease, cancer treatment or recovery after surgery, and the families caring for them.',
    heroSummary: 'Doctor-coordinated clinical nutrition therapy alongside active medical treatment.',
    who: 'People with a condition already under treatment, such as kidney disease, cancer treatment or recovery after surgery, and the families caring for them.',
    conds: [
      'Kidney disease',
      'Nutrition during cancer treatment',
      'After surgery',
      'After a hospital stay',
      'Any condition under treatment',
    ],
    keys: 'doctor physician specialist treatment kidney renal ckd dialysis cancer chemo chemotherapy radiation surgery operation hospital icu recovery complex condition medicines nephrologist oncologist',
    helps: [
      'We work in close collaboration with your treating doctor',
      'Meals matched to your reports, medicines and what your body can manage',
      "Progress reviewed with your doctor's advice at each step",
    ],
    includes: [
      'We work in close collaboration with your treating doctor',
      'Meals matched to your reports, medicines and what your body can manage',
    ],
    forYouIf: ['You or a family member are under active specialist care'],
    focusAreas: [
      { title: 'Specialist Coordination', detail: 'Aligned strictly with prescriptions and clinical targets.' },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['what-pcos-actually-is'],
    faqs: [],
    doc: true,
    image: '/img/prog-6.jpg',
  },
  {
    id: 'wedding-ready',
    slug: 'wedding-ready',
    topic: 'Wedding Ready',
    name: 'Wedding Ready',
    title: 'Wedding Ready',
    tag: 'Bride, groom, newlyweds & family',
    roman: 'III',
    categoryPill: 'CARE PROGRAM III · CELEBRATION PREP',
    icon: 'rings',
    iconType: 'skin',
    line: 'Look and feel your best on the day, without crash diets.',
    shortDesc: 'Look and feel your best on the day, without crash diets.',
    longDesc:
      'Brides, grooms, newlyweds and the wedding family, ideally starting three to six months ahead.',
    heroSummary: 'Sustainable countdown nutrition for glowing skin, steady energy, and natural tone before weddings.',
    who: 'Brides, grooms, newlyweds and the wedding family, ideally starting three to six months ahead.',
    conds: ['Bride', 'Groom', 'Couple', 'Wedding family', 'Skin & hair glow', 'Inch loss'],
    keys: 'wedding bride groom shaadi marriage engagement sangeet mehendi glow skin hair inch loss weight loss family',
    helps: [
      'A countdown plan timed to your wedding date',
      'Glow, energy and inches worked on without starving',
      'Room for functions, tastings and travel',
    ],
    includes: [
      'A countdown plan timed to your wedding date',
      'Glow, energy and inches worked on without starving',
    ],
    forYouIf: ['You want radiant energy through wedding week without starvation'],
    focusAreas: [
      { title: 'Countdown Strategy', detail: 'Paced weeks around fittings, sangeet and tastings.' },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['pcos-diet-normal-indian-day'],
    faqs: [],
    image: '/img/prog-5.jpg',
  },
  {
    id: 'mother-to-be',
    slug: 'mother-to-be',
    topic: 'Mother to Be',
    name: 'Mother to Be',
    title: 'Mother to Be',
    tag: 'Planning & pregnancy',
    roman: 'IV',
    categoryPill: 'CARE PROGRAM IV · MATERNAL CARE',
    icon: 'mother',
    iconType: 'maternity',
    line: 'We work with your gynaecologist, family and cook, using food and nutrition only, never medicine.',
    shortDesc:
      'We work with your gynaecologist, family and cook, using food and nutrition only, never medicine.',
    longDesc: 'Couples planning a baby, mothers-to-be and new mothers.',
    heroSummary: 'Trimester-by-trimester prenatal and postpartum nutrition crafted with your home kitchen.',
    who: 'Couples planning a baby, mothers-to-be and new mothers.',
    conds: ['Fertility prep', 'Pregnancy', 'Gestational diabetes', 'Postpartum recovery', 'Breastfeeding'],
    keys: 'pregnancy pregnant prenatal postnatal postpartum breastfeeding lactation fertility ivf conceive gestational diabetes trimester new mother mom',
    helps: [
      'Your gynaecologist, family and cook kept in the loop. We use food and nutrition only, never medicine',
      'Nutrition for each trimester, matched to your reports',
      'Nausea, cravings and energy handled with real food',
      'Recovery and breastfeeding support after birth',
    ],
    includes: [
      'Your gynaecologist, family and cook kept in the loop',
      'Trimester nutrition matched to your reports',
    ],
    forYouIf: ['You are planning a pregnancy, expecting, or recovering postpartum'],
    focusAreas: [
      { title: 'Trimester Nourishment', detail: 'Iron, calcium, DHA and sugar control through whole Indian meals.' },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['pcos-diet-normal-indian-day'],
    faqs: [],
    doc: true,
    image: '/img/prog-2.jpg',
  },
  {
    id: 'mother-child',
    slug: 'mother-child',
    topic: 'Mother & Child Nutrition',
    name: 'Mother & Child Nutrition',
    title: 'Mother & Child Nutrition',
    tag: 'Babies, kids & teens',
    roman: 'V',
    categoryPill: 'CARE PROGRAM V · FAMILY & CHILD',
    icon: 'kid',
    iconType: 'kids',
    line: "Simple strategies to manage your child's nutrition, while you look after yourself first.",
    shortDesc:
      "Simple strategies to manage your child's nutrition, while you look after yourself first.",
    longDesc: 'Parents of babies, children and teenagers.',
    heroSummary: 'Practical meal strategies from first foods and fussy eaters to school tiffins and teen growth.',
    who: 'Parents of babies, children and teenagers.',
    conds: [
      "Baby's first foods",
      'Fussy eaters',
      'Growing children',
      'Teens & exams',
      'School lunchboxes',
      'Weight in children',
    ],
    keys: 'baby infant weaning first foods kids child children toddler fussy picky growth teen teenager lunchbox school exams mother parent',
    helps: [
      'First foods and family meals your child will actually eat',
      'Mothers trained in practical feeding strategies, and supported in their own health too',
      'Growth, energy and iron checked as they grow',
    ],
    includes: [
      'First foods and family meals your child will actually eat',
      'Support for both mother and child at the family table',
    ],
    forYouIf: ['You want calm, nutritious mealtimes for growing children'],
    focusAreas: [
      { title: 'Picky Eating & Tiffins', detail: 'No food battles—balanced nutrient-dense family plates.' },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['indian-superfoods-for-thyroid-and-energy'],
    faqs: [],
    image: '/img/prog-2.jpg',
  },
  {
    id: 'healthy-ageing',
    slug: 'healthy-ageing',
    topic: 'Healthy Ageing',
    name: 'Healthy Ageing',
    title: 'Healthy Ageing',
    tag: '50+ · or a gift for parents',
    roman: 'VI',
    categoryPill: 'CARE PROGRAM VI · LONGEVITY & PARENTS',
    icon: 'ageing',
    iconType: 'holistic',
    line: 'Your health reports, turned into everyday meals that keep bones, muscles and energy strong.',
    shortDesc:
      'Your health reports, turned into everyday meals that keep bones, muscles and energy strong.',
    longDesc: 'Adults over 50, and children who want to give their parents better health.',
    heroSummary: 'Bone, muscle, cardiac, and digestion care designed for adults over 50 and parents.',
    who: 'Adults over 50, and children who want to give their parents better health.',
    conds: [
      'Strong bones & joints',
      'Muscle & strength',
      'Diabetes & BP in later life',
      'Digestion & appetite',
      'Menopause',
      'Recovery after illness',
    ],
    keys: 'ageing aging elderly senior parents 50 60 70 bones joints arthritis osteoporosis muscle strength menopause appetite recovery surgery illness hospital gift',
    helps: [
      'Wellness reports read and explained, with meals fortified for bones, muscles and energy',
      'Planned around existing conditions and medicines',
      'Can be given as a gift, with the family kept in the loop',
    ],
    includes: [
      'Wellness reports read and explained',
      'Fortified meals for strength, immunity and longevity',
    ],
    forYouIf: ['You want stronger muscles, stable sugar and sustained independence past 50'],
    focusAreas: [
      { title: 'Muscle & Bone Density', detail: 'Digestible protein, vitamin D, calcium and gentle movement support.' },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['indian-superfoods-for-thyroid-and-energy'],
    faqs: [],
    doc: true,
    image: '/img/prog-6.jpg',
  },
  {
    id: 'couple-health',
    slug: 'couple-health',
    topic: 'Couple Health',
    name: 'Couple Health',
    title: 'Couple Health',
    tag: 'For two',
    roman: 'VII',
    categoryPill: 'CARE PROGRAM VII · SHARED KITCHEN',
    icon: 'couple',
    iconType: 'scale',
    line: 'Work towards one health goal together, and keep each other on track.',
    shortDesc: 'Work towards one health goal together, and keep each other on track.',
    longDesc: 'Couples who share a kitchen and want to work towards a health goal together.',
    heroSummary: 'Shared household meal plans proportioned accurately for two people with individual goals.',
    who: 'Couples who share a kitchen and want to work towards a health goal together.',
    conds: [
      'Different goals, one kitchen',
      'Weight & fitness',
      'Planning a family',
      'Busy work lives',
      'Eating out & travel',
    ],
    keys: 'couple partner husband wife spouse together married family planning fertility conceive weight fitness',
    helps: [
      'One set of meals, portioned for two different goals',
      'Habits you build and keep together',
      'Check-ins for both of you, in one plan',
    ],
    includes: ['One set of meals, portioned for two goals'],
    forYouIf: ['You want one streamlined weekly grocery & cooking flow for two'],
    focusAreas: [{ title: 'Dual Portion Architecture', detail: 'Same dish base, targeted macros for each partner.' }],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['pcos-diet-normal-indian-day'],
    faqs: [],
    image: '/img/prog-1.jpg',
  },
  {
    id: 'fresher',
    slug: 'fresher',
    topic: 'Fresher in College',
    name: 'Fresher in College',
    title: 'Fresher in College',
    tag: 'Students just starting college',
    roman: 'VIII',
    categoryPill: 'CARE PROGRAM VIII · CAMPUS NUTRITION',
    icon: 'cap',
    iconType: 'skin',
    line: 'Canteen food and late nights add weight fast. Learn to eat smart, without missing out.',
    shortDesc:
      'Canteen food and late nights add weight fast. Learn to eat smart, without missing out.',
    longDesc:
      'Students just entering college, with fried and fast food suddenly everywhere, and parents who want them to stay healthy.',
    heroSummary: 'Smart mess, hostel, and late-night exam nutrition built for college students.',
    who: 'Students just entering college, with fried and fast food suddenly everywhere, and parents who want them to stay healthy.',
    conds: [
      'Hostel & mess food',
      'Exam-time energy',
      'Late nights & skipped meals',
      'Weight changes',
      'Cooking basics on a budget',
      'Skin & low energy',
    ],
    keys: 'college student university hostel pg mess canteen exams fresher teen teenager young adult budget cooking acne skin energy focus',
    helps: [
      'Smart picks from the mess, canteen and food delivery',
      'Simple meals you can make with a kettle or a small kitchen',
      'Energy and focus planned around exams and late nights',
    ],
    includes: ['Smart picks from the mess, canteen and food delivery'],
    forYouIf: ['You are navigating hostel food, irregular sleep, and budget meals'],
    focusAreas: [{ title: 'Hostel & Mess Survival', detail: 'Zero-kitchen and kettle-friendly protein & gut care.' }],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['indian-superfoods-for-thyroid-and-energy'],
    faqs: [],
    image: '/img/prog-1.jpg',
  },
  {
    id: 'corporate',
    slug: 'corporate',
    topic: 'Corporate Wellness',
    name: 'Corporate Wellness',
    title: 'Corporate Wellness',
    tag: 'For teams & workplaces',
    roman: 'IX',
    categoryPill: 'CARE PROGRAM IX · WORKPLACE HEALTH',
    icon: 'office',
    iconType: 'holistic',
    line: "Bring real change to your organisation by improving your employees' health.",
    shortDesc: "Bring real change to your organisation by improving your employees' health.",
    longDesc: 'HR and leadership teams who want a healthier, more energetic workplace.',
    heroSummary: 'Talks, interactive workshops, cafeteria menu redesign, and 1-on-1 employee nutrition coaching.',
    who: 'HR and leadership teams who want a healthier, more energetic workplace.',
    conds: [
      'Health talks',
      'Workshops',
      'Team challenges',
      '1-on-1 sessions for employees',
      'Canteen & menu review',
    ],
    keys: 'corporate company office workplace employees staff hr team wellness workshop talk canteen cafeteria',
    helps: [
      'Talks and workshops on the topics your team cares about',
      'Optional 1-on-1 consultations for employees',
      'Canteen and menu reviews with simple swaps',
    ],
    includes: ['Talks, workshops and cafeteria upgrades for organisations'],
    forYouIf: ['You lead a team looking for practical, science-backed workplace wellness'],
    focusAreas: [{ title: 'Executive & Team Energy', detail: 'Desk-fatigue nutrition, group talks and pantry audits.' }],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: ['indian-superfoods-for-thyroid-and-energy'],
    faqs: [],
    image: '/img/prog-5.jpg',
  },
];

const PROGRAM_ALIASES: Record<string, string> = {
  'weight-metabolic': 'weight-loss',
  'weight-management': 'weight-loss',
  hormonal: 'womens-health',
  mothers: 'mother-child',
  'mothers-care': 'mother-child',
  'gut-holistic': 'gut-health',
  'skin-hair': 'womens-health',
  children: 'mother-child',
};

export function getProgramBySlug(slug: string): Program | undefined {
  const canonical = PROGRAM_ALIASES[slug] || slug;
  return (
    LIFE_STAGE_PROGRAMS.find((p) => p.slug === canonical || p.id === slug || p.id === canonical) ||
    PROGRAMS.find((p) => p.slug === canonical || p.id === slug || p.id === canonical)
  );
}
