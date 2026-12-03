export interface HealthHub {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  heroDescription: string;
  symptoms: string[];
  nutritionPillars: {
    title: string;
    detail: string;
  }[];
  recommendedFoods: string[];
  relatedProgramSlug: string;
  seoTitle: string;
  seoDescription: string;
  faqs: {
    q: string;
    a: string;
  }[];
}

export const HEALTH_HUBS: HealthHub[] = [
  {
    slug: 'pcos-hormones',
    title: 'PCOS & Hormones',
    eyebrow: 'Endocrine & Cycle Health Hub',
    summary: 'Root-cause nutritional guidance for insulin resistance, irregular cycles, and androgen balance.',
    heroDescription:
      'PCOS is a metabolic and endocrine pattern—not just an ovarian condition. By stabilizing post-meal blood glucose, lowering cortisol, and nourishing liver detoxification pathways, cycles and energy restore naturally.',
    symptoms: [
      'Irregular or delayed menstrual cycles',
      'Afternoon energy crashes and stubborn midsection weight',
      'Hormonal jawline acne or excess facial hair',
      'Cravings for sweets shortly after meals',
    ],
    nutritionPillars: [
      {
        title: 'Glycemic Pairing Over Restriction',
        detail: 'Pair complex Indian grains like jowar, bajra, and hand-pounded rice with fiber and clean protein to blunt insulin spikes.',
      },
      {
        title: 'Traditional Seed Cycling',
        detail: 'Rotate soaked flax, pumpkin, sesame, and sunflower seeds across follicular and luteal phases for gentle hormone support.',
      },
      {
        title: 'Anti-Inflammatory Spices',
        detail: 'Use cinnamon, fenugreek (methi), turmeric, and spearmint infusions to naturally assist insulin sensitivity.',
      },
    ],
    recommendedFoods: ['Spearmint Tea', 'Soaked Fenugreek Seeds', 'Ragi & Jowar', 'Amla', 'Pumpkin Seeds', 'Moong Dal'],
    relatedProgramSlug: 'hormonal',
    seoTitle: 'PCOS & Hormonal Health Nutrition Guide',
    seoDescription:
      'Evidence-based PCOS and hormone balancing nutrition guide by Lovneet Batra: insulin sensitivity, seed cycling, and real Indian whole foods.',
    faqs: [
      {
        q: 'Can PCOS be managed without birth control pills?',
        a: 'Targeted nutrition, sleep hygiene, and resistance movement address underlying insulin and inflammatory drivers naturally alongside your doctor’s guidance.',
      },
    ],
  },
  {
    slug: 'thyroid',
    title: 'Thyroid Health',
    eyebrow: 'Metabolism & Thyroid Hub',
    summary: 'Support T4-to-T3 conversion, steady metabolism, and relief from hypothyroidism fatigue.',
    heroDescription:
      'Optimal thyroid function relies on key micronutrients—selenium, zinc, iodine, iron, and tyrosine—paired with calm adrenal rhythm and gut absorption.',
    symptoms: [
      'Persistent morning fatigue despite 8 hours of sleep',
      'Unexplained weight gain or sluggish digestion',
      'Hair thinning, dry skin, and cold sensitivity',
      'Brain fog and low afternoon motivation',
    ],
    nutritionPillars: [
      {
        title: 'Cofactor Micronutrients',
        detail: 'Include selenium-rich Brazil nuts, pumpkin seeds, and sprouted lentils to assist T4-to-T3 hormone conversion.',
      },
      {
        title: 'Smart Preparation of Crucifers',
        detail: 'Lightly steam or cook cruciferous vegetables with warming spices rather than avoiding nutrient-dense greens altogether.',
      },
      {
        title: 'Medication Spacing',
        detail: 'Maintain a calm 45–60 minute buffer between morning thyroid medication, caffeine, and calcium-rich foods.',
      },
    ],
    recommendedFoods: ['Brazil Nuts (1–2/day)', 'Cooked Palak & Methi', 'Coconut Oil', 'Moong Sprouts', 'Coriander Seed Water'],
    relatedProgramSlug: 'hormonal',
    seoTitle: 'Thyroid & Hypothyroidism Nutrition Hub',
    seoDescription:
      'Practical clinical nutrition strategies for hypothyroidism, Hashimoto’s fatigue, and thyroid hormone conversion.',
    faqs: [
      {
        q: 'Should I eliminate gluten completely for thyroid health?',
        a: 'We assess autoimmune markers and digestive response individually before removing entire food groups.',
      },
    ],
  },
  {
    slug: 'gut-health',
    title: 'Gut Health',
    eyebrow: 'Microbiome & Digestion Hub',
    summary: 'Eliminate bloating, acid reflux, and sluggish digestion using the 5R gut restoration approach.',
    heroDescription:
      'Over 70% of your immune system and key mood neurotransmitters reside in your gut. Restoring digestive fire and microbial diversity transforms energy, skin, and mental clarity.',
    symptoms: [
      'Post-meal bloating, heaviness, or gas',
      'Morning acidity or heartburn',
      'Irregular bowel habits or food sensitivities',
      'Dull skin and afternoon sluggishness',
    ],
    nutritionPillars: [
      {
        title: 'Traditional Indian Probiotics',
        detail: 'Fermented beetroot kanji, homemade dahi, and naturally fermented rice provide gentle live bacterial diversity.',
      },
      {
        title: 'Soothing Digestive Spices',
        detail: 'Ajwain, roasted jeera, saunf, and fresh ginger stimulate digestive enzymes gently without harsh laxatives.',
      },
      {
        title: 'Mindful Chewing & Meal Spacing',
        detail: 'Allow 3.5–4 hours between meals so the migrating motor complex sweeps the gut cleanly.',
      },
    ],
    recommendedFoods: ['Beetroot Kanji', 'Fennel & Ajwain Water', 'Stewed Apples', 'Moong Dal Khichdi', 'Homemade Curd'],
    relatedProgramSlug: 'gut-holistic',
    seoTitle: 'Gut Health & Microbiome Restoration Guide',
    seoDescription:
      'Heal bloating, acidity, and gut dysbiosis naturally with Indian fermented foods, digestive spices, and clinical nutrition.',
    faqs: [
      {
        q: 'Are raw salads good for a bloated gut?',
        a: 'During active gut healing, lightly steamed or sautéed vegetables are far gentler to digest than cold raw bowls.',
      },
    ],
  },
  {
    slug: 'weight',
    title: 'Weight & Metabolism',
    eyebrow: 'Sustainable Fat Loss Hub',
    summary: 'Release stubborn weight calmly without starvation, rebound gain, or macro obsession.',
    heroDescription:
      'Lasting weight balance is a byproduct of metabolic health—not extreme caloric deprivation. When hormones, sleep, and muscle nutrition align, weight releases sustainably.',
    symptoms: [
      'Weight rebounding after every crash diet',
      'Constant hunger and evening snacking urges',
      'Slowed metabolism from chronic under-eating',
      'Fatigue during workouts',
    ],
    nutritionPillars: [
      {
        title: 'Protein & Fiber Anchors',
        detail: 'Start every meal with fiber-rich vegetables and bio-available protein to preserve lean mass and satiety.',
      },
      {
        title: 'Circadian Early Dinners',
        detail: 'Lighter, earlier dinners aligned with sunset dramatically improve overnight insulin sensitivity.',
      },
      {
        title: 'Zero Food Guilt',
        detail: 'Include celebratory family meals mindfully so consistency spans months and years, not just 10 days.',
      },
    ],
    recommendedFoods: ['Roasted Makhana', 'Besan & Moong Chilla', 'Seasonal Whole Fruit', 'Buttermilk (Chaas)', 'Millets'],
    relatedProgramSlug: 'weight-metabolic',
    seoTitle: 'Sustainable Weight Loss & Metabolic Nutrition Guide',
    seoDescription:
      'Achieve lasting weight management without restrictive diets through metabolic pairing and mindful Indian meals.',
    faqs: [
      {
        q: 'How fast should healthy weight loss happen?',
        a: 'Steady fat loss of 0.5–1 kg per week protects muscle, hormones, and skin elasticity without rebound.',
      },
    ],
  },
  {
    slug: 'motherhood',
    title: 'Motherhood',
    eyebrow: 'Pregnancy & Postpartum Hub',
    summary: 'Nourish fertility, every pregnancy trimester, lactation supply, and postpartum strength.',
    heroDescription:
      'From preconception to the fourth trimester and beyond, maternal nutrition builds two generations of vitality—replenishing iron, folate, calcium, and emotional resilience.',
    symptoms: [
      'First-trimester nausea or food aversions',
      'Low iron, B12, or Vitamin D stores during pregnancy',
      'Postpartum exhaustion and recovery fatigue',
      'Concerns around breast milk supply & nutrition',
    ],
    nutritionPillars: [
      {
        title: 'Trimester-Specific Focus',
        detail: 'Gentle hydration and folate in Trimester 1; iron, protein, and bone-building calcium in Trimesters 2 and 3.',
      },
      {
        title: 'Traditional Postpartum Healing',
        detail: 'Warm, easy-to-digest foods like ajwain water, gondh, soaked nuts, and nourishing dals rebuild tissue.',
      },
      {
        title: 'Galactagogue Whole Foods',
        detail: 'Shatavari, oats, fenugreek, and fennel naturally nourish maternal energy and lactation.',
      },
    ],
    recommendedFoods: ['Saffron & Almond Milk', 'Ragi Porridge', 'Soaked Dates & Figs', 'Ajwain & Fennel Water', 'Spinach Dal'],
    relatedProgramSlug: 'mothers',
    seoTitle: 'Pregnancy, Lactation & Postpartum Nutrition Hub',
    seoDescription:
      'Comprehensive trimester-by-trimester and postpartum maternal nutrition guidance rooted in science and Indian wisdom.',
    faqs: [
      {
        q: 'When can I start postpartum nutrition care?',
        a: 'Right from the first week postpartum—our early focus is gentle warmth, gut healing, and lactation support.',
      },
    ],
  },
  {
    slug: 'articles',
    title: 'Clinical Articles',
    eyebrow: 'Evidence-Based Library',
    summary: 'Deep-dive guides across hormones, gut health, weight science, and family longevity.',
    heroDescription:
      'Browse our full library of peer-reviewed clinical insights written to turn complex biochemistry into calm everyday kitchen decisions.',
    symptoms: [
      'Conflicting wellness trends on social media',
      'Uncertainty around lab test markers',
      'Seeking practical science-backed kitchen habits',
    ],
    nutritionPillars: [
      {
        title: 'Root-Cause Clarity',
        detail: 'Understand the why behind cravings, energy dips, and hormone signals.',
      },
      {
        title: 'Indian Pantry Wisdom',
        detail: 'Bridge modern clinical nutrition with time-tested traditional ingredients.',
      },
    ],
    recommendedFoods: ['Seasonal Local Produce', 'Cold-Pressed Oils', 'Whole Spices', 'Cultured Dairy', 'Sprouted Pulses'],
    relatedProgramSlug: 'gut-holistic',
    seoTitle: 'Clinical Nutrition Articles & Wellness Library',
    seoDescription:
      'Read science-backed articles on PCOS, thyroid, gut healing, and sustainable nutrition by Lovneet Batra.',
    faqs: [
      {
        q: 'How often are new guides published?',
        a: 'Our clinical team publishes fresh evidence-backed articles and seasonal kitchen guides weekly.',
      },
    ],
  },
];

export function getHealthHubBySlug(slug: string): HealthHub | undefined {
  return HEALTH_HUBS.find((h) => h.slug === slug);
}
