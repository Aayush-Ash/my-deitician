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
    title: 'Avocado & Hemp Green Goddess Bowl',
    category: 'Breakfast',
    time: '12 mins',
    calories: 380,
    protein: '18g',
    carbs: '28g',
    fats: '22g',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    description: 'Creamy Hass avocado blended with baby spinach, hemp hearts, and lime over warm organic quinoa.',
    dietTags: ['Vegan', 'Gluten-Free', 'High-Fiber']
  },
  {
    id: 'r2',
    title: 'Golden Turmeric Lentil Dahl with Wilted Kale',
    category: 'Dinner',
    time: '25 mins',
    calories: 410,
    protein: '24g',
    carbs: '52g',
    fats: '11g',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    description: 'Slow-simmered red lentils infused with fresh root turmeric, ginger, black pepper, and antioxidant coconut broth.',
    dietTags: ['Anti-Inflammatory', 'High-Protein', 'PCOS-Friendly']
  },
  {
    id: 'r3',
    title: 'Wild Berry Chia Seed Collagen Pudding',
    category: 'Snacks',
    time: '5 mins',
    calories: 220,
    protein: '14g',
    carbs: '18g',
    fats: '9g',
    image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=600&q=80',
    description: 'Omega-3 rich chia seeds soaked in almond milk, topped with antioxidant raspberries and pumpkin seeds.',
    dietTags: ['Skin Glow', 'Low GI', 'Keto-Friendly']
  }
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
    author: 'Dr. Jenkins, RD',
    summary: 'Discover how insulin resistance and cortisol sabotage metabolic rate, and why glucose flattening works 3x better than caloric restriction.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'b2',
    title: 'The 5-Step Gut Microbiome Protocol for Eradicating Bloating',
    category: 'Gut Health',
    readTime: '8 min read',
    date: 'Nov 04, 2026',
    author: 'Clinical Team',
    summary: 'A clinical deep-dive into small intestinal bacterial overgrowth (SIBO), resistant starches, and polyphenol-dense nutrition.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80'
  }
];

