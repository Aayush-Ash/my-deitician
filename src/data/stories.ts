export interface ClientStory {
  featured?: boolean;
  name: string;
  age?: number;
  city?: string;
  topics: string[];
  program: string;
  quote: string;
  start?: string;
  changed?: string;
  now?: string;
}

export interface CelebEndorsement {
  name: string;
  role: string;
  on: string;
  img: string;
  quote: string;
}

export const STORY_TOPICS = [
  'All',
  'Weight',
  'Wedding & pregnancy',
  'Digestion & energy',
  'Healthy eating',
] as const;

export const STORY_LIST: ClientStory[] = [
  {
    featured: true,
    name: 'Aayushi Jain',
    topics: ['Wedding & pregnancy', 'Weight'],
    program: 'Wedding Ready, then Mother to Be',
    quote:
      'Having worked closely with Lovneet for several years on my health plan, be it weight loss for my wedding or ensuring a healthy pre and post natal diet, her guidance has been exceptional and there’s no one I’d trust more!',
  },
  {
    name: 'Amita Ahluwalia',
    topics: ['Weight'],
    program: '1-on-1 Diet Consultation',
    quote:
      'Lovneet has managed my weight loss with empathy. She has accommodated my cravings every week. Over the last two months, I have not felt starved and have yet lost weight. I am grateful.',
  },
  {
    name: 'Aparna Juneja',
    topics: ['Digestion & energy'],
    program: '1-on-1 Diet Consultation',
    quote:
      "Lovneet's diet plan has been a game-changer in helping me achieve my health goals. I feel lighter, healthier, and have seen improvements in digestion and reduced stiffness. Her personalized approach has made a significant positive impact on my overall well-being.",
  },
  {
    name: 'Karishma Manga Bedi',
    topics: ['Digestion & energy'],
    program: '1-on-1 Diet Consultation',
    quote:
      'I was looking for a solution to feel well and nourished and Lovneet has provided me the best support and guidance for the same! I feel fitter, healthier and sleeping better and altogether am more energetic! This comes as respite after having had covid 3 times and now the body is feeling more like my old self.',
  },
  {
    name: 'Sanchit Arora',
    topics: ['Healthy eating'],
    program: '1-on-1 Diet Consultation',
    quote:
      'Best part about Lovneet mam’s diet program is that it is sustainable for a longer period of time. There’s so much healthy and enjoyable stuff to eat throughout the day. I am not left starving or hungry. I also keep getting wonderful recipes from her team.',
  },
  {
    name: 'Sonia Mehta',
    topics: ['Healthy eating'],
    program: '1-on-1 Diet Consultation',
    quote:
      'Dearest Lovneet, I have the highest regard and respect for you, not only as a wonderful and beautiful human being but also as the best, best dietitian ever. You keep literally everything in mind while writing a diet. The different foods and dishes that you recommend are so extremely nutritious.',
  },
  {
    name: 'Diksha Abbi',
    topics: ['Healthy eating'],
    program: '1-on-1 Diet Consultation',
    quote:
      'Thank you Lovneet. It has been a pleasure coming to you. I have enjoyed the diet and learned about healthy and balanced eating. Appreciate your personal interest.',
  },
  {
    name: 'Renu Kaushik',
    topics: ['Healthy eating'],
    program: '1-on-1 Diet Consultation',
    quote:
      'Loved her positive attitude towards healthy food. … You have already taught me to have a healthy diet and live well, and taught me a positive attitude towards healthy food. God bless.',
  },
];

export const CELEBS: CelebEndorsement[] = [
  {
    name: 'Sanjeev Kapoor',
    role: 'Chef',
    on: '50 Desi Super Drinks',
    img: '/img/voices/sanjeev-kapoor.jpg',
    quote:
      '… 50 Desi Super Drinks by Lovneet Batra bursts this bubble, proving that homegrown, seasonal, and fresh foods are true superfoods. … She has emphasized that ‘healthy foods need not taste bad,’ which I completely agree with.',
  },
  {
    name: 'Soha Ali Khan',
    role: 'Actor and author',
    on: 'Lovneet’s book',
    img: '/img/voices/soha-ali-khan.jpg',
    quote:
      'This book makes nutrition accessible by removing jargon and debunking myths, providing practical tips using common ingredients. …',
  },
  {
    name: 'Neha Dhupia',
    role: 'Actor',
    on: '50 Desi Super Drinks',
    img: '/img/voices/neha-dhupia.png',
    quote:
      'Lovneet Batra provides the perfect solution to keep you nourished, energized and healthy! … A must-read!',
  },
  {
    name: 'Tulsi Kumar',
    role: 'Singer',
    on: '50 Desi Super Drinks',
    img: '/img/voices/tulsi-kumar.png',
    quote:
      'The book features traditional Indian remedies that provide quick solutions to various issues. … I highly recommend this must-read book!',
  },
  {
    name: 'Justice A K Sikri',
    role: 'Former Judge, Supreme Court of India',
    on: 'Lovneet’s approach',
    img: '/img/voices/ak-sikri.jpg',
    quote:
      'A good nutritionist adopts a holistic approach to improve the lifestyle. … Losing weight entails automatically as a result of this, as an icing on the cake, but is not the prime focus. … Happily, Lovneet falls in this category.',
  },
  {
    name: 'Kadambini Sharma',
    role: 'Journalist',
    on: 'Lovneet’s book',
    img: '/img/voices/kadambini-sharma.jpg',
    quote:
      'Lovneet Batra brings to you this book with the same honesty, commitment and experience with which she works with the people who come to her for help as a nutritionist. …',
  },
  {
    name: 'Sanghamitra Chakraborty',
    role: '',
    on: 'Lovneet’s book',
    img: '/img/voices/sanghamitra-chakraborty.jpg',
    quote:
      'Your food philosophy, which is such a wonderful combination of science and love for good, clean foods, comes through. …',
  },
  {
    name: 'Nelofar Husain Currimbhoy',
    role: '',
    on: 'Lovneet’s book',
    img: '/img/voices/nelofar-currimbhoy.png',
    quote:
      'Lovneet’s recipe book is a ‘must have’ for all health conscious people. …',
  },
];
