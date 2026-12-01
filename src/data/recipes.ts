export interface Recipe {
  id: string;
  title: string;
  category: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner' | 'Smoothies';
  time: string;
  calories: number;
  protein: string;
  carbs: string;
  fats: string;
  image: string;
  description: string;
  dietTags: string[];
}

export const RECIPES: Recipe[] = [
  {
    id: 'r1',
    title: 'Amla, Ginger & Tulsi Desi Super Drink',
    category: 'Smoothies',
    time: '5 mins',
    calories: 45,
    protein: '1g',
    carbs: '9g',
    fats: '0g',
    image: '/images/cropped/prog-4.png',
    description: 'Vitamin-C rich Indian gooseberry blended with fresh ginger and tulsi for morning gut immunity.',
    dietTags: ['Vegan', 'Gut-Friendly', 'Immunity'],
  },
  {
    id: 'r2',
    title: 'Quinoa & Herb Clinical Nourish Bowl',
    category: 'Lunch',
    time: '15 mins',
    calories: 380,
    protein: '18g',
    carbs: '38g',
    fats: '14g',
    image: '/images/cropped/prog-1.png',
    description: 'Balanced macronutrient bowl with seasonal sautéed greens, lentils, and cold-pressed olive oil.',
    dietTags: ['PCOS-Friendly', 'High-Fiber', 'Anti-Inflammatory'],
  },
  {
    id: 'r3',
    title: 'Sourdough Avocado & Pasture Egg Toast',
    category: 'Breakfast',
    time: '8 mins',
    calories: 340,
    protein: '16g',
    carbs: '26g',
    fats: '19g',
    image: '/images/cropped/prog-6.png',
    description: 'Slow-fermented toast topped with healthy fats, clean protein, and micro-greens.',
    dietTags: ['Hormone Balance', 'Clean Protein'],
  },
];

export interface BlogPost {
  id: string;
  title: string;
  category: 'Hormones' | 'Weight Loss' | 'Gut Health' | 'Longevity';
  readTime: string;
  date: string;
  author: string;
  summary: string;
  image: string;
}

export const BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Why Counting Calories Fails for Women with Hormonal Imbalances',
    category: 'Hormones',
    readTime: '6 min read',
    date: 'Nov 12, 2026',
    author: 'Lovneet Batra',
    summary: 'Discover how insulin resistance and cortisol respond to nourishment rather than restriction, and how Indian whole foods restore balance.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'b2',
    title: 'The Gentle Gut Microbiome Protocol for Everyday Bloating',
    category: 'Gut Health',
    readTime: '7 min read',
    date: 'Nov 04, 2026',
    author: 'Nutrition by Lovneet Team',
    summary: 'Simple traditional fermented foods, digestive spices, and calm eating habits that heal gut lining naturally.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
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
