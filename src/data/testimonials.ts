export interface Testimonial {
  id: string;
  tag: string;
  name: string;
  role: string;
  rating: number;
  avatar: string;
  tags: string[];
  quote: string;
  metric: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    tag: 'PUBLIC FIGURE ENDORSEMENT',
    name: 'Chef Sanjeev Kapoor',
    role: 'Lifestyle Transformation',
    rating: 5,
    avatar: '/images/cropped/endorse-1.png',
    tags: ['Better Digestion', 'No Starvation'],
    quote: 'Her guidance made healthy eating feel simple, personal and sustainable.',
    metric: 'Lifestyle Transformation',
  },
  {
    id: '2',
    tag: 'CLIENT TRANSFORMATION',
    name: 'Meera Kapoor',
    role: 'Weight Wellness Journey',
    rating: 5,
    avatar: '/images/cropped/endorse-2.png',
    tags: ['Zero Restriction', 'Balanced Energy'],
    quote: 'I felt supported without feeling restricted.',
    metric: 'Weight Wellness Journey',
  },
  {
    id: '3',
    tag: 'FAMILY WELLNESS STORY',
    name: 'Rhea Malhotra',
    role: 'Family Nutrition Journey',
    rating: 5,
    avatar: '/images/cropped/endorse-3.png',
    tags: ['Family Habits', 'Clarity'],
    quote: 'Our food habits changed without stress or confusion.',
    metric: 'Family Nutrition Journey',
  },
];

export interface ExpertisePillar {
  id: string;
  title: string;
  description: string;
  footerLabel: string;
  icon: 'clipboard' | 'book' | 'mic' | 'flask' | 'zap' | 'heart';
}

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'clinical',
    title: 'Clinical Nutritionist',
    description: 'Science-backed nutrition expertise to address root causes and create lasting health transformations.',
    footerLabel: 'ROOT-CAUSE HEALING',
    icon: 'clipboard',
  },
  {
    id: 'author',
    title: 'Author',
    description: 'Author of bestselling books on nutrition & wellness that have empowered thousands of lives.',
    footerLabel: 'KNOWLEDGE THAT EMPOWERS',
    icon: 'book',
  },
  {
    id: 'speaker',
    title: 'Speaker & Podcaster',
    description: 'International speaker and podcast host spreading science-backed wellness with clarity and impact.',
    footerLabel: 'INSPIRING REAL CHANGE',
    icon: 'mic',
  },
  {
    id: 'functional',
    title: 'Functional Nutrition Expert',
    description: 'Specialized in functional nutrition to support hormonal balance, gut health, metabolism and lifestyle challenges.',
    footerLabel: 'PERSONALIZED SOLUTIONS',
    icon: 'flask',
  },
  {
    id: 'sports',
    title: 'Sports Nutrition',
    description: 'Helping individuals improve performance, recovery and energy through smart, sustainable nutrition.',
    footerLabel: 'PERFORM. RECOVER. THRIVE.',
    icon: 'zap',
  },
  {
    id: 'mentor',
    title: 'Mother & Wellness Mentor',
    description: 'A mother who truly understands real-life struggles and guides you with compassion and practical wisdom.',
    footerLabel: 'GUIDANCE WITH HEART',
    icon: 'heart',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: 'How are 1-on-1 consultations conducted?',
    answer: 'All consultations happen privately via HD video call (or phone) directly with Nutritionist Lovneet Batra or her senior clinical nutrition team from anywhere in the world.',
  },
  {
    question: 'Will I have to starve or give up Indian home-cooked meals?',
    answer: 'Never. Our philosophy is nourishing your body without fear, pressure, or restriction—working with your real Indian pantry, family meals, and cultural food preferences.',
  },
  {
    question: 'Do these plans work for PCOS, thyroid, and hormonal imbalances?',
    answer: 'Yes. We review your recent bloodwork and hormonal markers to build targeted, anti-inflammatory meal timings, seed cycling protocols, and insulin-sensitizing whole-food plans.',
  },
  {
    question: 'How does ongoing meal tracking and support work?',
    answer: 'You receive weekly personalized meal adjustments, simple daily check-ins, and direct accountability from your nutritionist so your progress stays calm and consistent.',
  },
  {
    question: 'Can I pause my program if I am travelling or unwell?',
    answer: 'Yes. Programs include flexible pause options for vacations, family events, or travel so you never lose momentum or feel pressured.',
  },
];
