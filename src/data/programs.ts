import type { ConcernIconType } from '@/components/ConcernIconSvg';

export interface Program {
  id: string;
  slug: string;
  topic: string;
  name: string;
  title: string;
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
  return PROGRAMS.find((p) => p.slug === canonical || p.id === slug || p.id === canonical);
}
