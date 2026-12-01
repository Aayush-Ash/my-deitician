export interface Program {
  id: string;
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
}

export const PROGRAMS: Program[] = [
  {
    id: 'hormonal-health',
    number: '01',
    categoryPill: 'WEIGHT WELLNESS',
    title: 'Clinical Nutrition Plans',
    badge: 'Clinical Focus',
    shortDesc: 'Personalized nutrition for lasting health, prevention and everyday well-being.',
    longDesc: 'Comprehensive clinical protocol targeting root causes of hormonal imbalance, PCOS, thyroid markers, diabetes, and gut wellness through real Indian whole foods.',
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
      'PCOS, Thyroid & Metabolic blood-work analysis & interpretation',
      'Seed cycling & Indian superfood nourishment roadmap',
      'Insulin & cortisol balancing meal timing protocol',
      'Non-restrictive everyday home-cooked meal plans',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Moong Dal Chilla with Mint Chutney & Soaked Almonds' },
      { meal: 'Lunch', description: 'Ragi & Jawar Roti with Seasonal Sabzi, Dal & Curd' },
      { meal: 'Snack', description: 'Roasted Makhana & Spearmint Herbal Infusion' },
      { meal: 'Dinner', description: 'Light Vegetable Khichdi with Cow Ghee & Sautéed Greens' },
    ],
    idealFor: [
      'PCOS, PCOD, or hormonal cycle regulation',
      'Hypothyroidism, diabetes, or fatty liver markers',
      'Preventative metabolic & everyday vitality',
    ],
  },
  {
    id: 'mothers-and-mothers-to-be',
    number: '02',
    categoryPill: 'INNER GLOW',
    title: 'Women & Mother Care',
    badge: 'Specialized Care',
    shortDesc: 'Support for every stage of womanhood, pregnancy, postpartum and beyond.',
    longDesc: 'Nurturing maternal care from preconception fertility optimization to trimester-specific nourishment and postpartum lactation recovery.',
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
      'Trimester-by-trimester folate, iron, and DHA guidance',
      'Gentle remedies for morning sickness and acidity',
      'Postpartum lactation recovery & traditional healing foods',
      'Safe, gentle strength restoration post-delivery',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Saffron Almond Milk Oats with Chia & Figs' },
      { meal: 'Lunch', description: 'Iron-Rich Spinach Lentil Dal with Bajra Flatbread' },
      { meal: 'Snack', description: 'Gondh & Dry Fruit Energy Bite with Warm Fennel Tea' },
      { meal: 'Dinner', description: 'Nourishing Vegetable Soup with Quinoa & Paneer' },
    ],
    idealFor: [
      'Expectant mothers across all trimesters',
      'Preconception fertility nourishment',
      'New mothers seeking gentle postpartum healing',
    ],
  },
  {
    id: 'kids-nutrition',
    number: '03',
    categoryPill: 'TOTAL WELLNESS',
    title: 'Child Nutrition',
    badge: 'Family Friendly',
    shortDesc: 'Healthy eating habits, better immunity and balanced growth for your little ones.',
    longDesc: 'Build lifelong joyful eating habits with kid-friendly whole foods that strengthen gut immunity, bone growth, and focus without mealtime battles.',
    duration: '8 Weeks',
    consultations: '4 Family Consultations + Meal Guides',
    iconType: 'kids',
    accentColor: '#616B47',
    bgLight: '#F2EFE6',
    image: '/images/cropped/prog-3.png',
    imageAlign: 'full',
    pricing: {
      usd: 149,
      inr: 3499,
      cadence: 'full program',
    },
    highlights: [
      'Practical strategies for selective and picky eaters',
      'Creative tiffin & school lunchbox recipes',
      'Immunity-boosting seasonal foods & growth nutrients',
      'Calm, pressure-free family meal routines',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Banana Ragi Pancakes sweetened naturally with dates' },
      { meal: 'Lunch', description: 'Crispy Paneer & Sweet Potato Cutlets with Mint Dip' },
      { meal: 'Snack', description: 'Rainbow Fruit Skewers & Roasted Cashew Mix' },
      { meal: 'Dinner', description: 'Creamy Hidden-Veggie Millet Pasta Bowl' },
    ],
    idealFor: [
      'Toddlers and school-age selective eaters',
      'Children needing stronger seasonal immunity',
      'Parents wanting healthy tiffin ideas',
    ],
  },
  {
    id: 'weight-management',
    number: '04',
    categoryPill: 'WEIGHT WELLNESS',
    title: 'Healthy Weight Loss',
    badge: 'Most Popular',
    shortDesc: 'Sustainable weight loss that fits your life, not restrictive diets.',
    longDesc: 'Science-backed metabolic nourishment designed to release stubborn weight sustainably while keeping your energy, mood, and home-cooked meals intact.',
    duration: '12 Weeks',
    consultations: '6 Bi-weekly 1:1 Video Calls',
    iconType: 'scale',
    accentColor: '#616B47',
    bgLight: '#F2EFE6',
    image: '/images/cropped/prog-4.png',
    imageAlign: 'left',
    pricing: {
      usd: 199,
      inr: 4999,
      cadence: 'full program',
    },
    highlights: [
      'Personalized portion & glycemic balance without calorie obsession',
      'Weekly check-ins & adaptive menu updates',
      'Smart strategies for travel, festivals, and dining out',
      'Sustainable fat loss with zero crash dieting',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Besan Chilla with Stuffed Paneer & Coriander Chutney' },
      { meal: 'Lunch', description: 'Hand-pounded Rice with Toor Dal, Bhindi & Cucumber Raita' },
      { meal: 'Snack', description: 'Hibiscus & Rosemary Detox Elixir with Roasted Chana' },
      { meal: 'Dinner', description: 'Grilled Tofu / Fish with Steamed Broccoli & Millet Soup' },
    ],
    idealFor: [
      'Individuals stuck in yo-yo dieting cycles',
      'Busy professionals seeking practical home food plans',
      'Anyone seeking sustainable weight balance',
    ],
  },
  {
    id: 'skin-and-hair-care',
    number: '05',
    categoryPill: 'INNER GLOW',
    title: 'Skin, Hair & Anti-Aging',
    badge: 'Inner Beauty',
    shortDesc: 'Nourish from within for healthy skin, strong hair and natural radiance.',
    longDesc: 'Target inflammation, gut triggers, and cellular micronutrient gaps to restore clear skin, resilient hair growth, and natural radiance from the inside out.',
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
      'Root-cause acne, pigmentation & hair-fall mapping',
      'Collagen-supporting amino acids, Vitamin C & zinc foods',
      'Gut-skin axis restoration & hydration elixirs',
      'Anti-inflammatory Indian spices & antioxidant protocol',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Amla & Aloe Glow Shot followed by Berry Chia Pudding' },
      { meal: 'Lunch', description: 'Avocado & Sprouted Moong Salad with Pumpkin Seeds' },
      { meal: 'Snack', description: 'Soaked Walnuts, Brazil Nuts & Rosehip Tea' },
      { meal: 'Dinner', description: 'Turmeric & Coconut Lentil Stew with Sautéed Spinach' },
    ],
    idealFor: [
      'Hormonal acne, dullness, or inflammatory flare-ups',
      'Hair thinning and brittle nails',
      'Long-term cellular glow & graceful aging',
    ],
  },
  {
    id: 'holistic-health',
    number: '06',
    categoryPill: 'TOTAL WELLNESS',
    title: 'Immunity & Lifestyle Reset',
    badge: 'Longevity',
    shortDesc: 'Reset your body and mind with better immunity, energy and daily balance.',
    longDesc: 'A calm, restorative reset focused on gut microbiome repair, circadian rhythm alignment, stress resilience, and effortless everyday vitality.',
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
      '5R Gut Restoration Protocol for bloating & acidity relief',
      'Circadian meal timing for deep sleep & morning clarity',
      'Traditional fermented probiotics & polyphenol-rich herbs',
      'Stress & adrenal recovery nutrition support',
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Avocado & Poached Egg on Multigrain Toast with Herbs' },
      { meal: 'Lunch', description: 'Fermented Rice & Kanji with Seasonal Greens' },
      { meal: 'Snack', description: 'Tulsi Ginger Infusion with Soaked Pistachios' },
      { meal: 'Dinner', description: 'Warm Carrot, Ginger & Red Lentil Healing Broth' },
    ],
    idealFor: [
      'Persistent bloating, IBS, or low energy',
      'Afternoon crashes and disrupted sleep',
      'Anyone seeking a calm holistic lifestyle reset',
    ],
  },
];
