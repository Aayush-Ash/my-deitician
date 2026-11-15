export interface Program {
  id: string;
  title: string;
  badge: string;
  shortDesc: string;
  longDesc: string;
  duration: string;
  consultations: string;
  iconType: 'scale' | 'hormone' | 'maternity' | 'kids' | 'skin' | 'holistic';
  accentColor: string;
  bgLight: string;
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
    id: 'weight-management',
    title: 'Weight Management',
    badge: 'Most Popular',
    shortDesc: 'Sustainable fat loss without extreme starvation or deprivation.',
    longDesc: 'A science-backed, metabolic-friendly approach designed to shed stubborn visceral fat while protecting lean muscle mass. No crash diets, zero hunger spikes, and long-term habits.',
    duration: '12 Weeks',
    consultations: '6 Bi-weekly 1:1 Video Calls',
    iconType: 'scale',
    accentColor: '#2F7E50',
    bgLight: '#EBF5EF',
    pricing: {
      usd: 199,
      inr: 4999,
      cadence: 'full program',
    },
    highlights: [
      'Personalized macronutrient & glycemic load mapping',
      'Continuous metabolic tracking & weekly recipe recalibration',
      'Daily WhatsApp accountability check-ins with your assigned dietitian',
      'Dining out & social gatherings survival guide'
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Warm Cinnamon Spiced Rolled Oats with Chia, Almond Butter & Berries' },
      { meal: 'Lunch', description: 'Rainbow Quinoa Bowl with Herb Grilled Tempeh/Paneer & Tahini Drizzle' },
      { meal: 'Snack', description: 'Roasted Makhana & Pumpkin Seeds with Green Matcha Tea' },
      { meal: 'Dinner', description: 'Anti-inflammatory Turmeric Lentil Stew with Steamed Greens' }
    ],
    idealFor: [
      'Individuals struggling with stubborn plateau weights',
      'Those exhausted from yo-yo diets and slow metabolism',
      'Busy professionals seeking easy meal prep'
    ]
  },
  {
    id: 'hormonal-health',
    title: 'Hormonal Health',
    badge: 'Clinical Focus',
    shortDesc: 'Target PCOS, thyroid, and cortisol naturally with nutrient timing.',
    longDesc: 'Comprehensive protocol targeting root causes of endocrine disruption. Balance insulin resistance, normalize menstrual cycles, reduce hirsutism, and lower systemic cortisol with clinical anti-inflammatory nutrition.',
    duration: '16 Weeks',
    consultations: '8 Bi-weekly 1:1 Video Calls',
    iconType: 'hormone',
    accentColor: '#D97706',
    bgLight: '#FEF3C7',
    pricing: {
      usd: 249,
      inr: 5999,
      cadence: 'full program',
    },
    highlights: [
      'PCOS & Thyroid blood-work analysis & lab interpretation',
      'Seed cycling & herbal adaptogen supplementation roadmap',
      'Inositol & magnesium glycemic balancing protocol',
      'Non-restrictive carb-pairing techniques to prevent insulin spikes'
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Avocado Seed Smash on Sprouted Sourdough with Poached Pasture Eggs / Tofu' },
      { meal: 'Lunch', description: 'Mediterranean Salmon / Chickpea Greek Salad with Extra Virgin Olive Oil' },
      { meal: 'Snack', description: 'Flaxseed & Cacao Energy Bites with Spearmint Infusion' },
      { meal: 'Dinner', description: 'Zucchini Ribbon Noodles with Walnut Pesto and Roasted Wild Mushrooms' }
    ],
    idealFor: [
      'PCOS, PCOD, or irregular cycle management',
      'Hypothyroidism or Hashimoto’s fatigue',
      'Adrenal burnout and persistent cortisol belly'
    ]
  },
  {
    id: 'mothers-and-mothers-to-be',
    title: 'Mothers & Mothers-to-Be',
    badge: 'Specialized Care',
    shortDesc: 'Nurturing maternal care, prenatal nourishment, and postpartum healing.',
    longDesc: 'From preconception fertility optimization to trimester-specific nourishment and postpartum lactation recovery. We protect maternal nutrient stores while supporting optimal fetal growth.',
    duration: 'Trimester to 6 Months',
    consultations: 'Unlimited WhatsApp + 10 Video Sessions',
    iconType: 'maternity',
    accentColor: '#E11D48',
    bgLight: '#FFE4E6',
    pricing: {
      usd: 299,
      inr: 6999,
      cadence: 'full program',
    },
    highlights: [
      'Trimester-by-trimester folate, choline, and DHA guidance',
      'Gentle remedies for morning sickness and acid reflux',
      'Postpartum lactation recovery & nutrient replenishment foods',
      'Safe, gentle weight restoration post-weaning'
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Golden Milk Golden Oatmeal with Saffron, Almonds & Hemp Seeds' },
      { meal: 'Lunch', description: 'Iron-Rich Spinach & Lentil Dahl with Finger Millet (Ragi) Flatbread' },
      { meal: 'Snack', description: 'Bone Broth or Mineral Herbal Broth with Sesame Sesame Crackers' },
      { meal: 'Dinner', description: 'Baked Sweet Potato stuffed with Black Beans, Guacamole & Cumin Greens' }
    ],
    idealFor: [
      'Expectant mothers in 1st, 2nd, or 3rd trimesters',
      'Preconception planning and fertility enhancement',
      'New nursing mothers needing lactation support'
    ]
  },
  {
    id: 'kids-nutrition',
    title: 'Kids Nutrition',
    badge: 'Family Friendly',
    shortDesc: 'Overcome picky eating and fuel cognitive and physical milestones.',
    longDesc: 'Transform mealtime battles into joyful nutrition. We craft child-approved, color-rich recipes that foster healthy food relationships and build strong immune resilience.',
    duration: '8 Weeks',
    consultations: '4 Family Consultations + Meal Guides',
    iconType: 'kids',
    accentColor: '#059669',
    bgLight: '#D1FAE5',
    pricing: {
      usd: 149,
      inr: 3499,
      cadence: 'full program',
    },
    highlights: [
      'Fun sensory-based exposure therapy for picky eaters',
      'Hidden-veggie finger foods and healthy lunchbox recipes',
      'Growth spurts, gut health & allergy management plans',
      'Parenting scripts for calm, zero-pressure family dinners'
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Monster Green Banana Pancakes (sweetened with dates, packed with spinach)' },
      { meal: 'Lunch', description: 'Crispy Baked Tofu / Chicken Nuggets with Cauliflower Cheese Dip' },
      { meal: 'Snack', description: 'Rainbow Fruit Skewers with Greek Yogurt Honey Dip' },
      { meal: 'Dinner', description: 'Hidden Veggie Mac & Cheese with Butternut Squash puree' }
    ],
    idealFor: [
      'Toddlers and young children with selective or picky eating',
      'Kids experiencing low appetite, constipation, or allergies',
      'Parents wanting nutrient-dense school lunch ideas'
    ]
  },
  {
    id: 'skin-and-hair-care',
    title: 'Skin & Hair Care',
    badge: 'Inner Beauty',
    shortDesc: 'Cellular rejuvenation for anti-inflammatory glow and hair strength.',
    longDesc: 'Real skincare begins from the inside out. Clear cystic acne, soothe eczema, and rebuild keratin & collagen from cellular amino acids, zinc, and bio-available vitamins.',
    duration: '10 Weeks',
    consultations: '5 Bi-weekly 1:1 Video Calls',
    iconType: 'skin',
    accentColor: '#7C3AED',
    bgLight: '#EDE9FE',
    pricing: {
      usd: 179,
      inr: 4499,
      cadence: 'full program',
    },
    highlights: [
      'Root-cause acne mapping: gut barrier vs. androgenic triggers',
      'Collagen co-factors: Vitamin C, silica, and copper dietary sources',
      'Hydration electrolyte balance and cellular water retention',
      'Elimination & reintroduction protocol for eczema/rosacea'
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Berry Antioxidant Smoothie with Marine Collagen / Pea Protein & Spinach' },
      { meal: 'Lunch', description: 'Avocado Citrus Wild Green Salad with Pumpkin Seeds & Extra Virgin Olive Oil' },
      { meal: 'Snack', description: 'Brazil Nuts (2) & Hibiscus Rose Glow Infusion' },
      { meal: 'Dinner', description: 'Steamed Wild Cod / Marinated Tempeh with Roasted Asparagus & Sweet Yam' }
    ],
    idealFor: [
      'Chronic adult acne, rosacea, or eczema flare-ups',
      'Post-telogen effluvium hair shedding and brittle nails',
      'Anyone seeking radiant, youth-preserving glow'
    ]
  },
  {
    id: 'holistic-health',
    title: 'Holistic Health',
    badge: 'Longevity',
    shortDesc: 'Gut microbiome repair, metabolic longevity, and sustained vitality.',
    longDesc: 'Designed for optimal longevity, circadian rhythm optimization, and gut dysbiosis resolution. Heal leaky gut, eliminate chronic brain fog, and elevate all-day natural energy.',
    duration: '12 Weeks',
    consultations: '6 Bi-weekly 1:1 Video Calls',
    iconType: 'holistic',
    accentColor: '#0D9488',
    bgLight: '#CCFBF1',
    pricing: {
      usd: 219,
      inr: 5299,
      cadence: 'full program',
    },
    highlights: [
      '5R Gut Restoration Protocol (Remove, Replace, Reinoculate, Repair, Rebalance)',
      'Circadian nutrient timing for restorative sleep & waking alertness',
      'Mitochondrial support foods rich in CoQ10 and polyphenols',
      'Continuous blood glucose spike mitigation strategies'
    ],
    sampleMenu: [
      { meal: 'Breakfast', description: 'Warm Bone Broth / Fermented Miso Broth followed by Scrambled Eggs with Chives' },
      { meal: 'Lunch', description: 'Kimchi & Ancient Grain Bowl with Roasted Shiitake & Steamed Broccoli' },
      { meal: 'Snack', description: 'Raw Sauerkraut Forkfuls with Walnuts & Chamomile Tea' },
      { meal: 'Dinner', description: 'Slow-cooked Herb Braised Grass-fed Stew / Root Veggie Casserole' }
    ],
    idealFor: [
      'Persistent bloating, IBS, or dysbiosis',
      'Chronic 3 PM afternoon energy crashes and brain fog',
      'Health enthusiasts seeking longevity & inflammation control'
    ]
  }
];

