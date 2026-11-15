export interface Testimonial {
  id: string;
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
    name: 'Ananya Sharma',
    role: 'PCOS Program Graduate',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    tags: ['Better Digestion', 'No Starvation'],
    quote: 'After 3 years of irregular periods and severe fatigue, Dr. Jenkins’ tailored protocol helped regulate my cycle within 8 weeks. I never felt deprived!',
    metric: 'Cycle Regulated in 8 Wks',
  },
  {
    id: '2',
    name: 'Marcus Vance',
    role: 'Metabolic Reset',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    tags: ['Energy Surges', 'Lost 14 kg'],
    quote: 'The app meal tracking and WhatsApp accountability were game-changers. My HbA1c dropped from 6.4 to 5.5 without any synthetic pills.',
    metric: '-14 kg & Normal HbA1c',
  },
  {
    id: '3',
    name: 'Priya Kulkarni',
    role: 'Postpartum Mother',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    tags: ['Lactation Support', 'Zero Fog'],
    quote: 'Gentle, comforting and so practical with a newborn. My milk supply stabilized and my postpartum inflammation vanished.',
    metric: 'Pain-Free Recovery',
  }
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: 'How are consultations conducted?',
    answer: 'All consultations happen 1-on-1 via our secure HD video portal (or Google Meet / Zoom). You will meet directly with Dr. Jenkins or your assigned senior clinical dietitian from the comfort of your home.'
  },
  {
    question: 'Will I have to starve or give up my favorite foods?',
    answer: 'Absolutely not! Our core clinical philosophy is "No Starvation". We believe in nutrient density, smart glycemic pairing, and sustainable habits so you can still enjoy dinners out and family meals.'
  },
  {
    question: 'How does the mobile app meal tracking work?',
    answer: 'Our dedicated client portal lets you snap photos of your meals in seconds. Your dietitian reviews them daily and sends audio/text feedback directly via WhatsApp and the app.'
  },
  {
    question: 'Can I pause my program if I travel?',
    answer: 'Yes! We offer up to 30 days of complimentary program pause for vacations, exams, or unforeseen medical events.'
  },
  {
    question: 'Do you cater to vegetarian, vegan, or regional diets?',
    answer: 'Yes, 100%. Over 65% of our global clients follow vegetarian, vegan, Jain, or specific cultural cuisines (South Asian, Mediterranean, East Asian, and Western whole foods).'
  }
];

