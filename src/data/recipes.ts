export interface Recipe {
  id: string;
  slug: string;
  title: string;
  category: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner' | 'Elixirs & Smoothies';
  time: string;
  servings: number;
  calories: number;
  protein: string;
  carbs: string;
  fats: string;
  image: string;
  description: string;
  dietTags: string[];
  ingredients: string[];
  steps: string[];
  nutritionistNote: string;
}

export const RECIPES: Recipe[] = [
  {
    id: 'r1',
    slug: 'amla-ginger-tulsi-elixir',
    title: 'Amla, Ginger & Tulsi Desi Super Drink',
    category: 'Elixirs & Smoothies',
    time: '5 mins',
    servings: 1,
    calories: 45,
    protein: '1g',
    carbs: '9g',
    fats: '0g',
    image: '/images/cropped/prog-4.png',
    description: 'Vitamin-C rich Indian gooseberry blended with fresh ginger and tulsi for morning gut immunity.',
    dietTags: ['Vegan', 'Gut-Friendly', 'Immunity'],
    ingredients: [
      '2 fresh amla (Indian gooseberries), deseeded and chopped',
      '1/2 inch fresh ginger root',
      '5–6 fresh tulsi (holy basil) leaves',
      '150 ml room-temperature filtered water',
      'Pinch of black salt & roasted cumin powder',
    ],
    steps: [
      'Add chopped amla, ginger, tulsi leaves, and water into a blender.',
      'Blend on high for 25 seconds until smooth.',
      'Strain lightly if preferred, or enjoy unfiltered for full prebiotic fiber.',
      'Stir in a pinch of black salt and roasted cumin and sip fresh on an empty stomach.',
    ],
    nutritionistNote:
      'Amla delivers natural Vitamin C bioflavonoids that support collagen repair, iron absorption, and steady morning immunity.',
  },
  {
    id: 'r2',
    slug: 'quinoa-herb-clinical-bowl',
    title: 'Quinoa & Herb Clinical Nourish Bowl',
    category: 'Lunch',
    time: '15 mins',
    servings: 1,
    calories: 380,
    protein: '18g',
    carbs: '38g',
    fats: '14g',
    image: '/images/cropped/prog-1.png',
    description: 'Balanced macronutrient bowl with seasonal sautéed greens, lentils, and cold-pressed olive oil.',
    dietTags: ['PCOS-Friendly', 'High-Fiber', 'Anti-Inflammatory'],
    ingredients: [
      '1/2 cup cooked white or tri-color quinoa',
      '1/2 cup steamed & spiced green moong or chickpeas',
      '1 cup lightly sautéed spinach, zucchini & bell peppers',
      '1 tbsp cold-pressed extra virgin olive oil + lemon juice',
      '1 tsp toasted pumpkin & sesame seeds',
    ],
    steps: [
      'Lightly sauté seasonal greens with garlic and turmeric for 3 minutes until crisp-tender.',
      'Arrange warm quinoa, protein-rich legumes, and sautéed greens in a wide bowl.',
      'Whisk olive oil, fresh lemon juice, and black pepper; drizzle generously on top.',
      'Finish with toasted seeds for zinc and crunch.',
    ],
    nutritionistNote:
      'Combining quinoa’s slow-release carbohydrates with legume protein and healthy olive oil prevents afternoon blood sugar crashes.',
  },
  {
    id: 'r3',
    slug: 'sourdough-avocado-egg-toast',
    title: 'Sourdough Avocado & Pasture Egg Toast',
    category: 'Breakfast',
    time: '8 mins',
    servings: 1,
    calories: 340,
    protein: '16g',
    carbs: '26g',
    fats: '19g',
    image: '/images/cropped/prog-6.png',
    description: 'Slow-fermented toast topped with healthy fats, clean protein, and micro-greens.',
    dietTags: ['Hormone Balance', 'Clean Protein'],
    ingredients: [
      '1 slice slow-fermented sourdough or multigrain bread, toasted',
      '1/2 ripe Hass avocado, sliced or lightly mashed with lime',
      '1 pasture-raised egg (poached or soft-boiled)',
      'Handful of baby arugula or micro-greens',
      'Pinch of chili flakes & sea salt',
    ],
    steps: [
      'Toast the sourdough slice until golden and crisp.',
      'Layer fresh greens and mashed avocado seasoned with lime juice.',
      'Top with a warm soft-poached egg and sprinkle chili flakes and sea salt.',
    ],
    nutritionistNote:
      'Fermented sourdough lowers phytic acid for easier mineral absorption, while choline in the egg yolk nourishes brain and hormone health.',
  },
  {
    id: 'r4',
    slug: 'golden-turmeric-moong-khichdi',
    title: 'Golden Turmeric & Ghee Moong Khichdi',
    category: 'Dinner',
    time: '20 mins',
    servings: 2,
    calories: 360,
    protein: '15g',
    carbs: '46g',
    fats: '11g',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
    description: 'Soothing gut-restorative yellow moong dal and hand-pounded rice tempered with cumin and cow ghee.',
    dietTags: ['Gut-Friendly', 'Vegetarian', 'Anti-Inflammatory'],
    ingredients: [
      '1/2 cup split yellow moong dal, soaked 20 minutes',
      '1/3 cup hand-pounded or aged basmati rice',
      '1/2 tsp turmeric, 1 tsp cumin seeds, pinch of hing (asafoetida)',
      '1 tbsp grass-fed A2 cow ghee',
      '1 cup finely chopped bottle gourd (lauki) or carrot',
    ],
    steps: [
      'Warm ghee in a pressure cooker or heavy pot; add cumin seeds, ginger, and hing.',
      'Stir in chopped vegetables, soaked dal, rice, and turmeric with 3 cups of warm water.',
      'Simmer until soft and creamy; serve warm for an effortless, gut-calming dinner.',
    ],
    nutritionistNote:
      'Split yellow moong dal is one of the easiest complete-amino plant proteins on the digestive lining—ideal for light early dinners.',
  },
  {
    id: 'r5',
    slug: 'roasted-makhana-mint-trail',
    title: 'Crunchy Herb Makhana & Pumpkin Seed Mix',
    category: 'Snacks',
    time: '10 mins',
    servings: 2,
    calories: 175,
    protein: '7g',
    carbs: '20g',
    fats: '8g',
    image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=700&q=80',
    description: 'Dry-roasted fox nuts tossed in mint, curry leaves, and mineral-rich pumpkin seeds for 4 PM cravings.',
    dietTags: ['PCOS-Friendly', 'Gluten-Free', 'Vegan'],
    ingredients: [
      '2 cups lotus seeds (makhana)',
      '2 tbsp raw pumpkin seeds',
      '1 tsp cold-pressed coconut oil or ghee',
      'Dried mint powder, curry leaves & rock salt',
    ],
    steps: [
      'Dry roast makhana on low flame for 6–7 minutes until crisp when crushed.',
      'Warm 1 tsp oil with curry leaves, toss in makhana, pumpkin seeds, mint, and rock salt.',
      'Cool completely and store in an airtight glass jar.',
    ],
    nutritionistNote:
      'Low-glycemic makhana paired with magnesium-rich pumpkin seeds keeps evening sugar cravings at bay.',
  },
  {
    id: 'r6',
    slug: 'ragi-banana-kids-pancakes',
    title: 'Naturally Sweet Ragi & Banana Pancakes',
    category: 'Breakfast',
    time: '12 mins',
    servings: 2,
    calories: 280,
    protein: '9g',
    carbs: '44g',
    fats: '8g',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80',
    description: 'Calcium-rich finger millet pancakes mashed with ripe banana and cinnamon for joyful kids mornings.',
    dietTags: ['Kids-Friendly', 'Vegetarian', 'No Refined Sugar'],
    ingredients: [
      '1/2 cup sprouted ragi (finger millet) flour',
      '1 ripe banana, mashed smooth',
      '1/2 cup warm milk or almond milk',
      '1/4 tsp cinnamon & 1 tsp A2 ghee for pan cooking',
    ],
    steps: [
      'Whisk mashed banana, ragi flour, cinnamon, and milk into a smooth pourable batter.',
      'Spoon small rounds onto a warm greased skillet and cook 2 minutes per side.',
      'Serve with fresh berries or a drizzle of date syrup.',
    ],
    nutritionistNote:
      'Ragi provides natural bio-available calcium and iron for growing bones without refined flour or white sugar.',
  },
];

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'Hormones' | 'Weight Loss' | 'Gut Health' | 'Longevity';
  readTime: string;
  date: string;
  author: string;
  summary: string;
  image: string;
  keyTakeaways: string[];
  content: string[];
}

export const BLOGS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'why-counting-calories-fails-hormonal-imbalance',
    title: 'Why Counting Calories Fails for Women with Hormonal Imbalances',
    category: 'Hormones',
    readTime: '6 min read',
    date: 'Nov 12, 2026',
    author: 'Lovneet Batra',
    summary:
      'Discover how insulin resistance and cortisol respond to nourishment rather than restriction, and how Indian whole foods restore balance.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=80',
    keyTakeaways: [
      'Aggressive calorie cuts elevate cortisol, prompting the body to store stubborn midsection fat.',
      '100 calories of refined sugar and 100 calories of soaked almonds trigger completely different hormonal cascades.',
      'Balancing meal timing, fiber anchors, and restorative sleep stabilizes insulin effortlessly.',
    ],
    content: [
      'For decades, women dealing with PCOS, thyroid sluggishness, or unexplained weight gain have been told the same exhausting formula: eat less, exercise harder. Yet clinically, extreme caloric restriction frequently backfires.',
      'When energy drops too sharply, the hypothalamus interprets scarcity and raises cortisol—our primary stress hormone. Elevated cortisol directly impairs insulin sensitivity and slows thyroid T4-to-T3 conversion, leaving you tired, moody, and stuck on a plateau.',
      'Instead of shrinking portions until you feel deprived, shift focus to glycemic stability: begin meals with fiber-rich vegetables, include clean protein at every sitting, honor an early light dinner, and work with traditional anti-inflammatory spices like methi, cinnamon, and turmeric.',
    ],
  },
  {
    id: 'b2',
    slug: 'gentle-gut-microbiome-protocol-bloating',
    title: 'The Gentle Gut Microbiome Protocol for Everyday Bloating',
    category: 'Gut Health',
    readTime: '7 min read',
    date: 'Nov 04, 2026',
    author: 'Nutrition by Lovneet Team',
    summary:
      'Simple traditional fermented foods, digestive spices, and calm eating habits that heal the gut lining naturally.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80',
    keyTakeaways: [
      'Constant grazing prevents the gut’s natural housekeeping wave from clearing trapped gas and residue.',
      'Warm, cooked meals and spices like ajwain and jeera ease digestion better than cold smoothies during flare-ups.',
      'Small daily doses of traditional fermented foods rebuild microbial resilience steadily.',
    ],
    content: [
      'Bloating is rarely about eating too much—more often, it signals a tired digestive lining, rushed eating under stress, or an imbalanced gut microbiome.',
      'Simple shifts make an immediate difference: pause 3.5 to 4 hours between meals, sip warm fennel or ajwain water between sittings, favor lightly cooked vegetables over raw salads at dinner, and introduce 2 tablespoons of probiotic fermented kanji or homemade curd at lunch.',
      'When your nervous system shifts out of fight-or-flight during meals, digestive enzyme secretion improves naturally within days.',
    ],
  },
  {
    id: 'b3',
    slug: 'indian-superfoods-for-thyroid-and-energy',
    title: '5 Everyday Indian Kitchen Superfoods for Thyroid & Energy',
    category: 'Longevity',
    readTime: '5 min read',
    date: 'Oct 24, 2026',
    author: 'Lovneet Batra',
    summary:
      'Practical pantry staples—from soaked coriander seeds to amla and cow ghee—that nourish thyroid conversion.',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=700&q=80',
    keyTakeaways: [
      'Coriander seed (dhania) water gently supports morning thyroid inflammation and water retention.',
      'Selenium and zinc from seeds and nuts act as critical cofactors for active T3 hormone production.',
      'Healthy fats like A2 cow ghee aid fat-soluble Vitamin A and D absorption.',
    ],
    content: [
      'You do not need exotic imported powders to support thyroid energy. Your Indian kitchen already holds remarkably bio-available endocrine nourishment.',
      'Soaking 1 tablespoon of whole coriander seeds overnight and simmering them briefly in the morning creates a soothing mineral infusion. Pairing meals with 1–2 Brazil nuts for selenium, pumpkin seeds for zinc, and a teaspoon of pure ghee builds steady metabolic vitality day after day.',
    ],
  },
];

export interface FreeEbook {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  pages: string;
  highlight: string;
  topics: string[];
}

export const FREE_EBOOKS: FreeEbook[] = [
  {
    id: 'eb1',
    number: '01',
    title: '50 Desi Super Drinks (Starter Guide)',
    subtitle: 'Morning elixirs, gut tonics & hormone-friendly infusions from your spice box.',
    pages: '24 Pages',
    highlight: 'Most Downloaded',
    topics: ['Amla & Ginger Immunity Shot', 'Spearmint PCOS Cooler', 'Fennel Bloating Relief'],
  },
  {
    id: 'eb2',
    number: '02',
    title: 'The PCOS & Hormonal Plate Guide',
    subtitle: 'Visual Indian meal templates to stabilize insulin and support natural cycles.',
    pages: '18 Pages',
    highlight: 'PCOS Focus',
    topics: ['Seed Cycling Calendar', 'Smart Grain Swaps', '7-Day Breakfast Matrix'],
  },
  {
    id: 'eb3',
    number: '03',
    title: '7-Day Gentle Gut Reset Rituals',
    subtitle: 'Calm acidity, sluggish digestion, and afternoon fatigue in one restorative week.',
    pages: '20 Pages',
    highlight: 'Gut Health',
    topics: ['Kanji Fermentation Recipe', 'Mindful Meal Spacing', 'Light Early Dinners'],
  },
  {
    id: 'eb4',
    number: '04',
    title: 'Indian Kitchen Protein Handbook',
    subtitle: 'Easy vegetarian and family-friendly ways to hit daily protein without chalky shakes.',
    pages: '16 Pages',
    highlight: 'Vegetarian',
    topics: ['Dal & Millet Pairings', 'High-Protein Tiffins', 'Soaking & Sprouting Guide'],
  },
  {
    id: 'eb5',
    number: '05',
    title: 'Nourishing Motherhood & Postpartum',
    subtitle: 'Essential nutrients from Trimester 1 through lactation and gentle recovery.',
    pages: '22 Pages',
    highlight: 'Mothers Care',
    topics: ['Iron & Folate Foods', 'Traditional Gondh & Ajwain', 'Lactation Support'],
  },
];

export interface KnowledgeCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'reels' | 'podcast' | 'recipes' | 'hormones' | 'gut';
}

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  {
    id: 'reels',
    title: 'Nutrition Reels',
    subtitle: 'Quick tips for a healthier you.',
    icon: 'reels',
  },
  {
    id: 'podcast',
    title: 'Podcast Conversations',
    subtitle: 'Real conversations on health and healing.',
    icon: 'podcast',
  },
  {
    id: 'recipes',
    title: 'Recipes & Guides',
    subtitle: 'Nourishing ideas for everyday life.',
    icon: 'recipes',
  },
  {
    id: 'hormones',
    title: 'PCOS & Hormonal Health',
    subtitle: "Education for women's wellness.",
    icon: 'hormones',
  },
  {
    id: 'gut',
    title: 'Gut Health Education',
    subtitle: 'Simple science-backed guidance.',
    icon: 'gut',
  },
];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return RECIPES.find((r) => r.slug === slug || r.id === slug);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOGS.find((b) => b.slug === slug || b.id === slug);
}
