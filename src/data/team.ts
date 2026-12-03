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
    specialty: 'PCOS, Endocrine Disorders, Holistic Weight & Maternal Care',
    experience: '14+ Years',
    bio: 'Award-winning clinical nutritionist, bestselling author of "50 Desi Super Drinks", and speaker dedicated to bridging modern nutrition science with timeless Indian food wisdom.',
    image: '/images/cropped/hero-lovneet.png',
  },
  {
    id: 'ananya',
    name: 'Dr. Ananya Verma, RD',
    role: 'Senior Hormonal & Thyroid Dietitian',
    specialty: 'PCOS, Hashimoto’s, Perimenopause & Lab Interpretation',
    experience: '9+ Years',
    bio: 'Specializes in decoding complex blood panels and crafting calming, hormone-balancing meal schedules for busy professionals and mothers.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'rohan',
    name: 'Rohan Malhotra, MSc',
    role: 'Sports & Gut Microbiome Specialist',
    specialty: '5R Gut Restoration, IBS, Athletic Fueling & Metabolic Reset',
    experience: '8+ Years',
    bio: 'Works closely with runners, strength athletes, and clients overcoming chronic bloating to optimize gut absorption and all-day endurance.',
    image: '/images/cropped/endorse-1.png',
  },
];

export const BOOKS_AND_PRESS = [
  {
    title: '50 Desi Super Drinks',
    subtitle: 'Bestselling Wellness Book',
    desc: 'A practical guide featuring 50 healing traditional infusions, spices, and elixirs for gut, skin, immunity, and hormone balance.',
    image: '/images/cropped/book-drinks.png',
  },
  {
    title: 'Featured Across Leading Media',
    subtitle: 'Vogue • Femina • Forbes • Hindustan Times • India Today • TRS',
    desc: 'Regularly invited to demystify nutrition myths, women’s hormonal health, and sustainable Indian eating habits.',
    image: '/images/cropped/comm-1.png',
  },
];

export const CREDENTIALS = [
  'Registered & Certified Clinical Nutritionist (14+ Years Practice)',
  'Master of Science in Dietetics & Food Service Management',
  'Sports & Functional Nutrition Specialist',
  '25,000+ Clients & Women Guided Globally',
  'Published Author & National Media Health Columnist',
  'Evidence-Based, Zero-Starvation Clinical Methodology',
];
