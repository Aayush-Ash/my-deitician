export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
}

export const CARE_TEAM: TeamMember[] = [
  {
    id: 'lovneet',
    name: 'Lovneet Batra',
    role: 'Founder & Lead Clinical Nutritionist',
    specialty: 'PCOS, Endocrine Care, Metabolic Health & Maternal Nutrition',
    experience: '14+ Years',
    bio: 'Award-winning clinical nutritionist and bestselling author dedicated to bridging modern medical evidence with warm, everyday Indian food wisdom.',
    image: '/images/cropped/hero-lovneet.png',
  },
  {
    id: 'ananya',
    name: 'Dr. Ananya Verma, RD',
    role: 'Senior Hormonal & Thyroid Clinician',
    specialty: 'PCOS, Hypothyroidism, Perimenopause & Lab Interpretation',
    experience: '9+ Years',
    bio: 'Decodes blood markers carefully and designs calm, cycle-supportive nutrition routines for busy professionals and mothers worldwide.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'rohan',
    name: 'Rohan Malhotra, MSc',
    role: 'Gut & Metabolic Nutrition Specialist',
    specialty: 'IBS Relief, Microbiome Diversity & Metabolic Flexibility',
    experience: '8+ Years',
    bio: 'Works closely with clients navigating chronic bloating, reflux, and active performance fueling so digestion feels light again.',
    image: '/images/cropped/endorse-1.png',
  },
];

export const HER_STORY_PARAGRAPHS = [
  'After years of seeing clients bounce between punishing calorie charts and imported diet fads, Lovneet built a clinical practice around one grounding truth: lasting health grows out of food you actually recognize.',
  'Whether someone is managing PCOS in Bengaluru, navigating postpartum recovery in London, or balancing thyroid fatigue between work shifts, every plan begins by listening to real schedules, stress, and family kitchens.',
  'Over fourteen years of clinical consultations—and thousands of real-world cases—our philosophy has stayed calm and clear: diagnose thoughtfully, simplify meals rather than complicating them, and walk beside each client until habits feel effortless.',
];

export const WHAT_GUIDES_EVERY_PLAN = [
  {
    title: 'Food first, supplements second',
    detail:
      'We look closely at meal timing, iron and B12 bioavailability, gut absorption, and pantry staples before adding any clinical supplements.',
  },
  {
    title: 'Built around Indian eating',
    detail:
      'Home-cooked dals, millets, fermented pickles, tadka spices, and seasonal sabzis sit at the heart of every protocol.',
  },
  {
    title: 'Calm, structured follow-up',
    detail:
      'Real change takes gentle adjustments when travel, stress, or cycle weeks hit—so your care team checks in and adapts with you.',
  },
];

export const CREDENTIALS = [
  'Registered & Certified Clinical Nutritionist (14+ Years Clinical Practice)',
  'Master of Science in Food & Nutrition — University of Delhi',
  'Sports, Endocrine & Functional Clinical Nutrition Specialist',
  '10,000+ Clients & Women Guided Across India and Worldwide',
  'Published Wellness Author & National Health Columnist',
];

export const BOOKS_PUBLISHED = [
  {
    title: '50 Desi Super Drinks',
    subtitle: 'Healing Indian Infusions & Elixirs',
    desc: 'Fifty practical recipes turning kitchen spices, seeds, and seasonal herbs into gentle daily allies for digestion, hormones, immunity, and glowing skin.',
    amazonUrl: 'https://www.amazon.in/s?k=50+Desi+Super+Drinks+Lovneet+Batra',
    image: '/images/cropped/book-drinks.png',
  },
  {
    title: 'Glow From Within',
    subtitle: 'Clinical Nutrition for Everyday Resilience',
    desc: 'A grounded, readable guide connecting gut health, metabolic rhythm, and emotional nourishment for busy modern households.',
    amazonUrl: 'https://www.amazon.in/s?k=Lovneet+Batra+books',
    image: '/images/cropped/writing-lovneet.png',
  },
];

export const AWARDS_AND_PRESS = {
  awards: [
    'Best Clinical Nutritionist & Hormonal Wellness Leader',
    'Featured Wellness Author — Times of India Health Honors',
    'Trusted Nutrition Advisor for National Athletes & Maternal Care Initiatives',
  ],
  pressLogos: [
    { name: 'Vogue India', href: 'https://www.vogue.in' },
    { name: 'Femina', href: 'https://www.femina.in' },
    { name: 'Forbes India', href: 'https://www.forbesindia.com' },
    { name: 'Hindustan Times', href: 'https://www.hindustantimes.com' },
    { name: 'India Today', href: 'https://www.indiatoday.in' },
    { name: 'The Ranveer Show', href: 'https://www.youtube.com' },
  ],
};

// Keep backwards-compatible export used in any auxiliary pages
export const BOOKS_AND_PRESS = [
  {
    title: BOOKS_PUBLISHED[0].title,
    subtitle: 'Bestselling Wellness Book',
    desc: BOOKS_PUBLISHED[0].desc,
    image: BOOKS_PUBLISHED[0].image,
  },
  {
    title: 'Featured Across Leading Media',
    subtitle: 'Vogue · Femina · Forbes · Hindustan Times · India Today · TRS',
    desc: 'Regularly invited to clarify nutrition myths, PCOS nourishment, and practical Indian eating.',
    image: '/images/cropped/comm-1.png',
  },
];
