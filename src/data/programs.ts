export interface Program {
  id: string;
  slug: string;
  shortLabel: string;
  number: string;
  categoryPill: string;
  title: string;
  badge: string;
  shortDesc: string;
  longDesc: string;
  duration: string;
  consultations: string;
  iconType: 'scale' | 'hormone' | 'maternity' | 'kids' | 'skin' | 'holistic';
  accentColor: string;
  bgLight: string;
  image: string;
  imageAlign: 'full' | 'left';
  pricing: {
    usd: number;
    inr: number;
    cadence: string;
  };
  highlights: string[];
  sampleMenu: {
    meal: string;
    description: string;
  }[];
  idealFor: string[];
  faqs: {
    q: string;
    a: string;
  }[];
}

export const PROGRAMS: Program[] = [
  {
    id: 'weight-management',
    slug: 'weight-metabolic',
    shortLabel: 'Weight & metabolic',
    number: '01',
    categoryPill: 'WEIGHT WELLNESS',
    title: 'Weight & Metabolic Care',
    badge: 'Most Popular',
    shortDesc: 'Sustainable fat loss and metabolic repair that fits your real life, not crash diets.',
    longDesc:
      'A science-backed, metabolic-friendly protocol designed to shed stubborn weight while protecting muscle mass, stabilizing blood sugar, and keeping everyday home-cooked meals intact.',
    duration: '12 Weeks',
    consultations: '6 Bi-weekly 1:1 Video Calls',
    iconType: 'scale',
    accentColor: '#616B47',
    bgLight: '#F2EFE6',
    image: '/images/cropped/prog-4.png',
    imageAlign: 'full',
    pricing: {
      usd: 199,
      inr: 4999,
      cadence: 'full program',
    },
    highlights: [
      'Personalized glycemic & portion mapping without obsessive calorie counting',
      'Weekly check-ins & adaptive recipe recalibration',
      'Smart strategies for travel, festivals, and dining out',
      'Sustainable fat loss with zero crash dieting or starvation',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Moong Dal Chilla with Stuffed Paneer & Mint Coriander Chutney' },
      { meal: 'Lunch', description: 'Hand-pounded Rice with Toor Dal, Seasonal Sabzi & Probiotic Raita' },
      { meal: 'Snack', description: 'Hibiscus Rosemary Detox Elixir with Roasted Makhana' },
      { meal: 'Dinner', description: 'Light Millet Khichdi or Herb-Grilled Tofu with Sautéed Greens' },
    ],
    idealFor: [
      'Individuals stuck in yo-yo dieting or stubborn metabolic plateaus',
      'Busy professionals seeking practical Indian home-cooked meals',
      'Anyone seeking steady energy alongside sustainable weight loss',
    ],
    faqs: [
      {
        q: 'Will I have to give up rice or roti?',
        a: 'No. We balance portions, pairings, and meal timing around traditional Indian staples.',
      },
      {
        q: 'Are supplements mandatory?',
        a: 'Our focus is real food first; targeted supplements are recommended only if bloodwork shows a clinical deficiency.',
      },
    ],
  },
  {
    id: 'hormonal-health',
    slug: 'hormonal',
    shortLabel: 'Hormonal',
    number: '02',
    categoryPill: 'HORMONAL CARE',
    title: 'Hormonal & Endocrine Care',
    badge: 'Clinical Focus',
    shortDesc: 'Targeted clinical nutrition for PCOS, thyroid balance, insulin sensitivity, and cycle harmony.',
    longDesc:
      'Comprehensive protocol addressing root causes of PCOS, hypothyroidism, perimenopause, and cortisol disruption using anti-inflammatory whole foods, seed cycling, and gentle circadian nutrition.',
    duration: '16 Weeks',
    consultations: '8 Bi-weekly 1:1 Video Calls',
    iconType: 'hormone',
    accentColor: '#616B47',
    bgLight: '#F2EFE6',
    image: '/images/cropped/prog-1.png',
    imageAlign: 'full',
    pricing: {
      usd: 249,
      inr: 5999,
      cadence: 'full program',
    },
    highlights: [
      'PCOS, Thyroid & Endocrine blood-work interpretation',
      'Seed cycling & Indian superfood nourishment roadmap',
      'Insulin & cortisol balancing meal timing protocol',
      'Non-restrictive everyday home-cooked meal plans',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Soaked Almonds, Spearmint Tea & Besan Vegetable Cheela' },
      { meal: 'Lunch', description: 'Ragi & Jawar Roti with Methi Dal, Bhindi & Curd' },
      { meal: 'Snack', description: 'Flax & Pumpkin Seed Mix with Amla Shot' },
      { meal: 'Dinner', description: 'Quinoa Vegetable Bowl with Cold-Pressed Olive Oil' },
    ],
    idealFor: [
      'PCOS, PCOD, or irregular menstrual cycle management',
      'Hypothyroidism, Hashimoto’s fatigue, or insulin resistance',
      'Hormonal acne, hair fall, and PMS symptoms',
    ],
    faqs: [
      {
        q: 'Can this work alongside thyroid or PCOS medication?',
        a: 'Yes. We align nutrition timing with your doctor’s prescribed medication for safe synergy.',
      },
      {
        q: 'Do you review recent lab reports?',
        a: 'Yes, we analyze your lipid, thyroid, HbA1c, vitamin, and hormone panels during onboarding.',
      },
    ],
  },
  {
    id: 'mothers-and-mothers-to-be',
    slug: 'mothers',
    shortLabel: 'Mothers',
    number: '03',
    categoryPill: 'INNER GLOW',
    title: 'Women & Mother Care',
    badge: 'Specialized Care',
    shortDesc: 'Nurturing support for preconception, pregnancy trimesters, postpartum healing, and lactation.',
    longDesc:
      'Gentle maternal nutrition rooted in clinical science and traditional Indian recovery foods—protecting maternal nutrient reserves while supporting healthy fetal growth and postpartum recovery.',
    duration: 'Trimester to 6 Months',
    consultations: 'Unlimited Check-ins + 10 Video Sessions',
    iconType: 'maternity',
    accentColor: '#616B47',
    bgLight: '#F2EFE6',
    image: '/images/cropped/prog-2.png',
    imageAlign: 'full',
    pricing: {
      usd: 299,
      inr: 6999,
      cadence: 'full program',
    },
    highlights: [
      'Trimester-by-trimester folate, iron, calcium, and DHA guidance',
      'Gentle food remedies for morning sickness, reflux, and gestational sugar',
      'Postpartum lactation recovery & traditional healing foods',
      'Safe, unhurried strength restoration post-delivery',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Saffron Almond Milk Rolled Oats with Figs & Chia' },
      { meal: 'Lunch', description: 'Iron-Rich Spinach Lentil Dal with Bajra Flatbread & Ghee' },
      { meal: 'Snack', description: 'Traditional Gondh & Dry Fruit Bite with Fennel Water' },
      { meal: 'Dinner', description: 'Nourishing Vegetable Moong Soup with Paneer & Red Rice' },
    ],
    idealFor: [
      'Preconception fertility & egg-quality nourishment',
      'Expectant mothers in 1st, 2nd, or 3rd trimesters',
      'New mothers seeking lactation support & postpartum healing',
    ],
    faqs: [
      {
        q: 'Is postpartum weight loss rushed?',
        a: 'Never. Maternal recovery, micronutrient replenishment, and lactation supply come first.',
      },
      {
        q: 'Do you handle gestational diabetes?',
        a: 'Yes, we craft steady glycemic-controlled Indian meals tailored for pregnancy.',
      },
    ],
  },
  {
    id: 'holistic-health',
    slug: 'gut-holistic',
    shortLabel: 'Gut & holistic',
    number: '04',
    categoryPill: 'TOTAL WELLNESS',
    title: 'Gut & Holistic Reset',
    badge: 'Longevity',
    shortDesc: 'Heal bloating, acidity, and fatigue with microbiome repair and calm circadian rhythms.',
    longDesc:
      'Designed for gut microbiome repair, circadian rhythm alignment, immunity strength, and deep cellular longevity. Eliminate chronic bloating and brain fog while restoring steady all-day energy.',
    duration: '12 Weeks',
    consultations: '6 Bi-weekly 1:1 Video Calls',
    iconType: 'holistic',
    accentColor: '#616B47',
    bgLight: '#F2EFE6',
    image: '/images/cropped/prog-6.png',
    imageAlign: 'left',
    pricing: {
      usd: 219,
      inr: 5299,
      cadence: 'full program',
    },
    highlights: [
      '5R Gut Restoration Protocol for bloating, IBS & acidity relief',
      'Circadian meal timing for restorative sleep & morning clarity',
      'Traditional fermented probiotics & polyphenol-rich herbs',
      'Stress & adrenal recovery nutrition support',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Avocado & Poached Egg or Sprouted Moong on Sourdough' },
      { meal: 'Lunch', description: 'Fermented Rice & Beetroot Kanji with Seasonal Greens' },
      { meal: 'Snack', description: 'Tulsi Ginger Infusion with Soaked Walnuts' },
      { meal: 'Dinner', description: 'Warm Carrot, Ginger & Red Lentil Healing Broth' },
    ],
    idealFor: [
      'Persistent bloating, IBS, acid reflux, or sluggish digestion',
      'Afternoon energy crashes, brain fog, and poor sleep',
      'Anyone seeking a calm holistic lifestyle & immunity reset',
    ],
    faqs: [
      {
        q: 'How soon do bloating symptoms improve?',
        a: 'Many clients notice calmer digestion within the first 14–21 days of gentle gut triggers removal.',
      },
      {
        q: 'Are fermented Indian foods included?',
        a: 'Yes, traditional kanji, homemade curd, idli/dosa batters, and soothing spices feature regularly.',
      },
    ],
  },
  {
    id: 'skin-and-hair-care',
    slug: 'skin-hair',
    shortLabel: 'Skin & hair',
    number: '05',
    categoryPill: 'INNER GLOW',
    title: 'Skin, Hair & Anti-Aging',
    badge: 'Inner Beauty',
    shortDesc: 'Nourish from within for clear, radiant skin, stronger hair growth, and cellular vitality.',
    longDesc:
      'Target systemic inflammation, gut-skin triggers, and micronutrient gaps to restore clear skin, resilient hair follicles, and natural radiance from the inside out.',
    duration: '10 Weeks',
    consultations: '5 Bi-weekly 1:1 Video Calls',
    iconType: 'skin',
    accentColor: '#616B47',
    bgLight: '#F2EFE6',
    image: '/images/cropped/prog-5.png',
    imageAlign: 'left',
    pricing: {
      usd: 179,
      inr: 4499,
      cadence: 'full program',
    },
    highlights: [
      'Root-cause acne, pigmentation & hair-fall nutritional mapping',
      'Collagen-supporting amino acids, Vitamin C, zinc & biotin foods',
      'Gut-skin axis restoration & cellular hydration elixirs',
      'Anti-inflammatory Indian spices & antioxidant protocol',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Amla & Aloe Glow Shot followed by Berry Chia Pudding' },
      { meal: 'Lunch', description: 'Avocado & Sprouted Moong Salad with Pumpkin Seeds' },
      { meal: 'Snack', description: 'Soaked Brazil Nuts, Walnuts & Rosehip Tea' },
      { meal: 'Dinner', description: 'Turmeric Coconut Lentil Stew with Sautéed Spinach' },
    ],
    idealFor: [
      'Adult or hormonal acne, dull skin, or inflammatory flare-ups',
      'Hair shedding, thinning, and brittle nails',
      'Graceful aging and cellular antioxidant support',
    ],
    faqs: [
      {
        q: 'Do you eliminate all dairy for acne?',
        a: 'We evaluate individual tolerance first rather than applying blanket bans.',
      },
      {
        q: 'How long before hair fall slows down?',
        a: 'Hair cycles respond over 8–12 weeks as ferritin, protein, and zinc stores rebuild.',
      },
    ],
  },
  {
    id: 'kids-nutrition',
    slug: 'children',
    shortLabel: 'Children',
    number: '06',
    categoryPill: 'TOTAL WELLNESS',
    title: 'Child & Family Nutrition',
    badge: 'Family Friendly',
    shortDesc: 'Joyful eating habits, stronger seasonal immunity, and balanced growth for little ones.',
    longDesc:
      'Build lifelong positive food relationships with kid-approved whole-food recipes that strengthen gut immunity, bone density, and cognitive focus without mealtime battles.',
    duration: '8 Weeks',
    consultations: '4 Family Consultations + Meal Guides',
    iconType: 'kids',
    accentColor: '#616B47',
    bgLight: '#F2EFE6',
    image: '/images/cropped/prog-3.png',
    imageAlign: 'left',
    pricing: {
      usd: 149,
      inr: 3499,
      cadence: 'full program',
    },
    highlights: [
      'Practical, calm strategies for picky and selective eaters',
      'Creative tiffin & healthy school lunchbox recipes',
      'Immunity-boosting seasonal foods & growth nutrients',
      'Pressure-free family dining rituals',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Banana Ragi Pancakes sweetened naturally with dates' },
      { meal: 'Lunch', description: 'Crispy Paneer & Sweet Potato Cutlets with Mint Dip' },
      { meal: 'Snack', description: 'Rainbow Fruit Skewers & Roasted Cashew Mix' },
      { meal: 'Dinner', description: 'Creamy Hidden-Veggie Millet Pasta Bowl' },
    ],
    idealFor: [
      'Toddlers and school-age selective eaters',
      'Children needing stronger seasonal immunity & steady growth',
      'Parents wanting realistic, nutritious tiffin inspiration',
    ],
    faqs: [
      {
        q: 'What ages is this suitable for?',
        a: 'Designed for children ages 2 through 14, tailored to their developmental stage.',
      },
      {
        q: 'Are recipes quick for busy school mornings?',
        a: 'Yes, most breakfast and tiffin ideas take 10–15 minutes with simple pantry ingredients.',
      },
    ],
  },
];

export function getProgramBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug || p.id === slug);
}
