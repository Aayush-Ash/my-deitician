export interface Program {
  id: string;
  slug: string;
  roman: 'I' | 'II' | 'III' | 'IV' | 'V' | 'VI';
  number: string;
  shortLabel: string;
  categoryPill: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  heroSummary: string;
  iconType: 'scale' | 'hormone' | 'maternity' | 'kids' | 'skin' | 'holistic';
  image: string;
  forYouIf: string[];
  includes: string[];
  focusAreas: {
    title: string;
    detail: string;
  }[];
  howItWorks: {
    step: string;
    title: string;
    detail: string;
  }[];
  aboutFeesNote: string;
  relatedArticleSlugs: string[];
  faqs: {
    q: string;
    a: string;
  }[];
}

const DEFAULT_STEPS = [
  {
    step: '1',
    title: 'Reach out',
    detail: 'Tell us what you are navigating via our short enquiry form or WhatsApp.',
  },
  {
    step: '2',
    title: 'Listen',
    detail: 'Lovneet or a senior clinician reviews your health story, habits, and lab reports.',
  },
  {
    step: '3',
    title: 'Plan',
    detail: 'Receive a custom care scope and transparent fee details before anything is agreed.',
  },
  {
    step: '4',
    title: 'Confirm',
    detail: 'Start when you feel ready—with weekly follow-ups adjusted around real life.',
  },
];

export const ABOUT_FEES_COPY =
  'Fees vary depending on the length and type of care you need. We share fees clearly once we understand your situation—and nothing is billed before you agree.';

export const PROGRAMS: Program[] = [
  {
    id: 'weight-management',
    slug: 'weight-metabolic',
    roman: 'I',
    number: '01',
    shortLabel: 'Weight & metabolic',
    categoryPill: 'CARE PROGRAM I',
    title: 'Weight & Metabolic Health',
    shortDesc:
      'Steady, muscle-preserving weight care rooted in blood sugar stability and normal home-cooked meals.',
    longDesc:
      'Designed for people tired of restrictive cycles and rebounds. We work with insulin response, stress load, and realistic Indian meal structures so progress lasts without counting every calorie.',
    heroSummary:
      'Calm metabolic reset tailored to your blood markers, schedule, and family kitchen.',
    iconType: 'scale',
    image: '/images/cropped/prog-4.png',
    forYouIf: [
      'You lose weight on strict diets only to regain it once life gets busy',
      'Your fasting glucose, HbA1c, lipids, or energy dip unpredictably through the day',
      'You want a practical structure built around rice, roti, dal, and family meals',
    ],
    includes: [
      'Initial 1:1 clinical intake reviewing bloodwork, sleep, and lifestyle triggers',
      'Personalized weekly meal architecture tailored to home cooking and travel',
      'Ongoing WhatsApp guidance and scheduled check-ins with your care team',
      'Dining-out, travel, and festive adjustment playbooks included',
    ],
    focusAreas: [
      {
        title: 'Insulin & Blood Sugar Steady State',
        detail: 'Food sequencing and traditional grain pairings that blunt afternoon crashes and cravings.',
      },
      {
        title: 'Metabolic & Lipid Recovery',
        detail: 'Practical anti-inflammatory fats, fiber targets, and protein timing for cholesterol and fatty liver.',
      },
      {
        title: 'Sustainable Habits Without Deprivation',
        detail: 'Flexible templates designed for working parents, frequent flyers, and shift schedules.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: [
      'insulin-link-pcos-plans-miss',
      'why-counting-calories-fails-hormonal-imbalance',
      'pcos-diet-normal-indian-day',
    ],
    faqs: [
      {
        q: 'Will I have to give up traditional rice or wheat rotis?',
        a: 'No. We balance portions, soaking methods, and protein-fiber pairings around familiar home staples rather than banning whole food groups.',
      },
      {
        q: 'How long does it take before we review labs again?',
        a: 'We look at baseline bloodwork before starting and re-evaluate clinical markers typically around week 10–12 depending on your history.',
      },
      {
        q: 'What if I travel frequently or eat outside several days a week?',
        a: 'Your plan includes hotel, airport, and restaurant swap guides plus quick check-ins so travel never derails momentum.',
      },
    ],
  },
  {
    id: 'hormonal-health',
    slug: 'hormonal',
    roman: 'II',
    number: '02',
    shortLabel: 'Hormonal',
    categoryPill: 'CARE PROGRAM II',
    title: 'Hormonal Health',
    shortDesc:
      'Root-cause clinical nutrition for PCOS, thyroid function, cycle regularity, and perimenopause.',
    longDesc:
      'Hormonal symptoms are rarely isolated to one gland. We address insulin signaling, thyroid conversion, cortisol rhythms, and micronutrient stores with calming, whole-food protocols.',
    heroSummary:
      'Personalized nutrition care for PCOS, hypothyroidism, endometriosis, and mid-life transitions.',
    iconType: 'hormone',
    image: '/images/cropped/prog-1.png',
    forYouIf: [
      'Your cycles are irregular, painful, or unpredictable—or you have been diagnosed with PCOS',
      'You manage hypothyroidism or Hashimoto’s fatigue, hair fall, or sluggish recovery',
      'You are navigating perimenopause shifts in sleep, mood, or body composition',
    ],
    includes: [
      'Deep clinical review of hormone panels, thyroid markers, ferritin, vitamin D, and B12',
      'Phase-aligned meal guidance including traditional seed and spice pairings',
      'Regular check-ins adjusted to symptom shifts across your cycle',
      'Direct coordination with your gynecologist or endocrinologist notes when needed',
    ],
    focusAreas: [
      {
        title: 'PCOS and irregular cycles',
        detail: 'Addressing post-meal insulin peaks, ovulatory nutrition, and androgen balance naturally.',
      },
      {
        title: 'Thyroid and energy',
        detail: 'Selenium, zinc, iodine, and gut absorption support for active T3 conversion without goitrogen myths.',
      },
      {
        title: 'Perimenopause',
        detail: 'Protecting bone density, protein synthesis, sleep quality, and metabolic flexibility in your 40s and 50s.',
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
        q: 'Can nutrition help alongside existing thyroid or PCOS medication?',
        a: 'Yes. We align meal timing around morning thyroid medication so absorption improves and support underlying insulin and inflammation.',
      },
      {
        q: 'Do I need to cut out all dairy and gluten immediately?',
        a: 'Never by default. Eliminations are tested carefully only when symptoms or clinical markers point to sensitivity.',
      },
      {
        q: 'How soon do cycles or energy respond?',
        a: 'Most clients notice steadier afternoon energy and calmer digestion within 3–4 weeks, while hormonal cycle shifts unfold across 2–3 cycles.',
      },
    ],
  },
  {
    id: 'mothers-care',
    slug: 'mothers',
    roman: 'III',
    number: '03',
    shortLabel: 'Mothers & mothers-to-be',
    categoryPill: 'CARE PROGRAM III',
    title: 'Mothers & Mothers-to-be',
    shortDesc:
      'Trimester-by-trimester nourishment, gestational sugar care, postpartum recovery, and lactation support.',
    longDesc:
      'Thoughtful clinical nutrition across fertility preparation, pregnancy, and the demanding postpartum window—blending obstetric science with restorative Indian postpartum wisdom.',
    heroSummary:
      'Gentle, reassuring nutrition from conception planning through pregnancy and postpartum care.',
    iconType: 'maternity',
    image: '/images/cropped/prog-2.png',
    forYouIf: [
      'You are planning a pregnancy or navigating fertility care and egg quality support',
      'You are pregnant and managing nausea, low iron, or gestational diabetes',
      'You are postpartum—recovering strength, nourishing milk supply, and restoring depletion',
    ],
    includes: [
      'Trimester-responsive meal plans adapted around aversions, cravings, and lab work',
      'Gestational blood sugar monitoring and comforting snack strategies',
      'Traditional warming postpartum recovery foods balanced for digestion and energy',
      'Supportive check-ins tailored to unpredictable newborn schedules',
    ],
    focusAreas: [
      {
        title: 'Fertility & Preconception',
        detail: 'Folate, choline, iron stores, and insulin sensitivity preparation 3–6 months before conception.',
      },
      {
        title: 'Pregnancy & Gestational Care',
        detail: 'Fetal brain & bone micronutrients plus steady glycemic control without hunger.',
      },
      {
        title: 'Postpartum & Lactation',
        detail: 'Nutrient-dense lactogenic meals, tissue recovery, and gentle weight normalization.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: [
      'indian-superfoods-for-thyroid-and-energy',
      'gentle-gut-microbiome-protocol-bloating',
      'what-pcos-actually-is',
    ],
    faqs: [
      {
        q: 'Do you coordinate with my OB-GYN’s prenatal supplements?',
        a: 'Yes, we review every prescribed supplement so food choices complement absorption and never duplicate doses unnecessarily.',
      },
      {
        q: 'I have gestational diabetes—can I still eat enough for my baby?',
        a: 'Absolutely. We pair complex carbs, healthy fats, and protein cleanly so post-meal glucose stays steady while fetal growth stays nourished.',
      },
      {
        q: 'When can I start postpartum nutrition care?',
        a: 'Anytime from week 1 postpartum for gentle lactation & gut recovery, or months later when you are ready to rebuild energy.',
      },
    ],
  },
  {
    id: 'gut-holistic',
    slug: 'gut-holistic',
    roman: 'IV',
    number: '04',
    shortLabel: 'Gut & holistic health',
    categoryPill: 'CARE PROGRAM IV',
    title: 'Gut & Holistic Health',
    shortDesc:
      'Structured relief for bloating, acidity, IBS patterns, food sensitivities, and fatigue.',
    longDesc:
      'When your gut feels reactive, almost everything else suffers—sleep, immunity, mood, and nutrient absorption. We restore microbial resilience step by step without lifelong food fear.',
    heroSummary:
      'Calm investigative nutrition to soothe bloating, reflux, and sluggish digestion at the root.',
    iconType: 'holistic',
    image: '/images/cropped/prog-6.png',
    forYouIf: [
      'Daily bloating, reflux, sluggish bowels, or IBS symptoms dictate what you wear or eat',
      'You feel drained despite eating reasonably well or taking multivitamins',
      'Over-restrictive elimination diets have left your food variety tiny',
    ],
    includes: [
      'Detailed symptom-trigger timeline mapping across meals, stress, and sleep',
      'Gentle elimination and structured re-introduction—never endless restrictions',
      'Fermented Indian probio-rituals like kanji, buttermilk, and soothing spice infusions',
      'Weekly progress tuning as gut motility and tolerance strengthen',
    ],
    focusAreas: [
      {
        title: 'Calming Inflammation & Reflux',
        detail: 'Meal spacing, stomach acid rhythm, and soothing traditional broths & herbs.',
      },
      {
        title: 'Microbiome Diversity',
        detail: 'Gradually rebuilding prebiotic fibers and natural lacto-fermented Indian staples.',
      },
      {
        title: 'Careful Re-Introduction',
        detail: 'Expanding your safe food list so eating socially stops feeling intimidating.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: [
      'gentle-gut-microbiome-protocol-bloating',
      'indian-superfoods-for-thyroid-and-energy',
      'pcos-diet-normal-indian-day',
    ],
    faqs: [
      {
        q: 'Will I have to follow a strict low-FODMAP list forever?',
        a: 'Never. Short soothing phases are only temporary bridges before carefully testing tolerance and expanding variety.',
      },
      {
        q: 'Do you suggest pricey probiotic capsules?',
        a: 'We prioritize fermented kitchen staples and soluble fiber first, suggesting strain-specific probiotics only when clinically indicated.',
      },
      {
        q: 'Can this help if I also struggle with brain fog and poor sleep?',
        a: 'Yes—gut-brain signaling and micronutrient absorption strongly shape daytime focus and overnight rest.',
      },
    ],
  },
  {
    id: 'skin-hair',
    slug: 'skin-hair',
    roman: 'V',
    number: '05',
    shortLabel: 'Skin & hair',
    categoryPill: 'CARE PROGRAM V',
    title: 'Skin & Hair',
    shortDesc:
      'Clearer skin and stronger hair built internally via ferritin, collagen support, and inflammation care.',
    longDesc:
      'Topical serums only reach the surface. We examine iron stores, gut inflammation, insulin spikes, and essential amino acids so skin barrier clarity and hair density improve from within.',
    heroSummary:
      'Root-level nutritional care for adult acne, dullness, hair thinning, and scalp recovery.',
    iconType: 'skin',
    image: '/images/cropped/prog-5.png',
    forYouIf: [
      'Adult hormonal acne, pigmentation, or rosacea flares keep returning',
      'Hair shedding, diffuse thinning, or brittle nails have persisted for months',
      'Creams and shampoos give short relief without touching internal triggers',
    ],
    includes: [
      'Focused audit of serum ferritin, zinc, vitamin D, protein intake, and glycemic load',
      'Antioxidant-rich Indian spices, seed pairings, and gentle gut-skin support',
      'Clear tracking of breakouts, shedding phases, and hydration patterns',
      'Sustainable routines compatible with dermatological treatments',
    ],
    focusAreas: [
      {
        title: 'Hair Density & Ferritin Support',
        detail: 'Pairing bio-available iron and vitamin C alongside clean protein for active growth cycles.',
      },
      {
        title: 'Acne & Sebum Regulation',
        detail: 'Calming insulin-IGF-1 signaling and systemic inflammation behind jawline flares.',
      },
      {
        title: 'Collagen & Barrier Nourishment',
        detail: 'Polyphenols, omega-3 balance, and amino acid building blocks from real food.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: [
      'what-pcos-actually-is',
      'gentle-gut-microbiome-protocol-bloating',
      'indian-superfoods-for-thyroid-and-energy',
    ],
    faqs: [
      {
        q: 'How long does hair shedding take to respond to nutrition?',
        a: 'Hair follicles cycle slowly—energy and skin clarity often shift within 4–6 weeks, while reduced shedding typically becomes visible after 8–12 weeks.',
      },
      {
        q: 'Are vegan clients able to hit hair-building protein targets?',
        a: 'Yes, using sprouted dals, soaked nuts/seeds, tofu, amaranth, and smart amino-acid combinations.',
      },
      {
        q: 'Can I continue dermatologist prescriptions alongside this program?',
        a: 'Yes, nutrition works safely alongside prescribed topical or medical care.',
      },
    ],
  },
  {
    id: 'children-nutrition',
    slug: 'children',
    roman: 'VI',
    number: '06',
    shortLabel: "Children's nutrition",
    categoryPill: 'CARE PROGRAM VI',
    title: "Children's Nutrition",
    shortDesc:
      'Calm, practical guidance for picky eaters, growth spurts, immunity, and family tiffins.',
    longDesc:
      'Nutrition for growing children should never turn dinner tables into battlegrounds. We partner with parents to expand taste acceptance, close nutrient gaps, and simplify joyful school tiffins.',
    heroSummary:
      'Practical family-first nutrition for picky eating, immunity, focus, and healthy growth.',
    iconType: 'kids',
    image: '/images/cropped/prog-3.png',
    forYouIf: [
      'Mealtime battles and extreme pickiness make every day exhausting',
      'Frequent colds, low appetite, or low iron/calcium levels worry you',
      'You need realistic lunchbox ideas kids will actually finish without packaged snacks',
    ],
    includes: [
      'Growth curve, appetite pattern, and routine review tailored to your child’s age',
      'Low-pressure texture & flavor bridging techniques for selective eaters',
      'Nutrient-dense tiffin boxes, growth smoothies, and after-school snack matrices',
      'Parent coaching check-ins designed for stress-free family meals',
    ],
    focusAreas: [
      {
        title: 'Picky Eating Without Battles',
        detail: 'Gentle repeated exposure, smart texture swaps, and hiding-free nourishment that builds trust.',
      },
      {
        title: 'Growth & Immunity Foundations',
        detail: 'Calcium, iron, zinc, vitamin D, and omega fats shaped for active school years.',
      },
      {
        title: 'Practical School Tiffins',
        detail: '15-minute morning prep recipes children genuinely enjoy with friends.',
      },
    ],
    howItWorks: DEFAULT_STEPS,
    aboutFeesNote: ABOUT_FEES_COPY,
    relatedArticleSlugs: [
      'indian-superfoods-for-thyroid-and-energy',
      'gentle-gut-microbiome-protocol-bloating',
      'why-counting-calories-fails-hormonal-imbalance',
    ],
    faqs: [
      {
        q: 'What age range does Children’s Nutrition support?',
        a: 'We work with toddlers from 18 months through school-age children and growing teenagers.',
      },
      {
        q: 'My child only eats plain paratha or noodles—can you work from there?',
        a: 'Yes! We build gentle bridges starting right from the textures and flavors your child already accepts.',
      },
      {
        q: 'Do we have to cook separate meals for the child and parents?',
        a: 'No—plans use one shared family base with tiny child-friendly adaptations.',
      },
    ],
  },
];

const PROGRAM_ALIASES: Record<string, string> = {
  'weight-management': 'weight-metabolic',
  'mothers-care': 'mothers',
  'children-nutrition': 'children',
};

export function getProgramBySlug(slug: string): Program | undefined {
  const canonical = PROGRAM_ALIASES[slug] || slug;
  return PROGRAMS.find((p) => p.slug === canonical || p.id === slug);
}
