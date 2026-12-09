export interface HealthHub {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  heroDescription: string;
  topics: string[];
  startHereSlugs: string[];
  faqs: {
    q: string;
    a: string;
  }[];
  recipeSlugs: string[];
  relatedProgramSlug: string;
  programBannerTitle: string;
  programBannerSubtitle: string;
  seoTitle: string;
  seoDescription: string;
}

export const HEALTH_HUBS: HealthHub[] = [
  {
    slug: 'pcos-hormones',
    title: 'PCOS & hormones',
    eyebrow: 'PCOS AND HORMONAL HEALTH',
    headline: 'PCOS and hormonal health, explained clearly.',
    heroDescription:
      'Practical, science-backed reading on insulin signaling, irregular cycles, mood shifts, and Indian meals that calm symptoms without extreme restriction.',
    topics: ['PCOS', 'Insulin balance', 'Cycle & fertility', 'Hormone recipes'],
    startHereSlugs: [
      'pcos-diet-normal-indian-day',
      'what-pcos-actually-is',
      'insulin-link-pcos-plans-miss',
    ],
    faqs: [
      {
        q: 'Do I have to quit rice, dairy, and gluten completely for PCOS?',
        a: 'Not by default. Most women respond far better to food sequencing, fiber-protein pairings, and calming post-meal blood glucose than aggressive blanket bans.',
      },
      {
        q: 'Why do I crave sweets right after lunch with PCOS?',
        a: 'When lunch lacks sufficient protein or soluble fiber, blood insulin spikes and drops quickly—triggering a biological search for fast sugar.',
      },
      {
        q: 'How does seed cycling actually support menstrual regularity?',
        a: 'Soaked flax, pumpkin, sesame, and sunflower seeds supply lignans, zinc, vitamin E, and omega fatty acids that gently aid estrogen clearance and progesterone balance.',
      },
      {
        q: 'Can clinical nutrition help alongside prescribed medication or IVF prep?',
        a: 'Yes. Targeted nutrition works alongside your gynecologist or endocrinologist to improve ovulatory markers and insulin sensitivity.',
      },
    ],
    recipeSlugs: [
      'rajma-tikki',
      'quinoa-herb-clinical-bowl',
      'amla-ginger-tulsi-elixir',
      'roasted-makhana-mint-trail',
    ],
    relatedProgramSlug: 'hormonal',
    programBannerTitle: 'Want help applying this to your cycles and labs?',
    programBannerSubtitle:
      'Explore the Hormonal Health program for 1:1 clinical care built around Indian food.',
    seoTitle: 'PCOS and Hormonal Health Hub | Nutrition by Lovneet',
    seoDescription:
      'Clear clinical nutrition guides, FAQs, and everyday Indian recipes for PCOS, insulin resistance, and hormonal balance.',
  },
  {
    slug: 'thyroid',
    title: 'Thyroid care',
    eyebrow: 'THYROID & METABOLIC ENERGY',
    headline: 'Thyroid care, built for steady daytime energy.',
    heroDescription:
      'Clear answers on T4-to-T3 conversion, morning medication timing, selenium & zinc nourishment, and managing weight sluggishness gently.',
    topics: ['Hypothyroidism', 'Hashimoto’s', 'Morning routine', 'Energy'],
    startHereSlugs: [
      'indian-superfoods-for-thyroid-and-energy',
      'why-counting-calories-fails-hormonal-imbalance',
      'gentle-gut-microbiome-protocol-bloating',
    ],
    faqs: [
      {
        q: 'How long should I wait after my morning thyroid tablet to drink tea or breakfast?',
        a: 'Ideally 45 to 60 minutes with plain water only—tea, coffee, calcium, or iron supplements taken too soon reduce medication absorption.',
      },
      {
        q: 'Do I need to avoid cooked broccoli, cauliflower, or cabbage?',
        a: 'No. Thorough cooking breaks down goitrogenic compounds cleanly while keeping cruciferous fiber and sulforaphane intact.',
      },
      {
        q: 'Why does fatigue persist even when my TSH looks normal?',
        a: 'Suboptimal ferritin, low vitamin D or B12, sluggish T4-to-T3 conversion, and chronic calorie under-eating often explain lingering tiredness.',
      },
      {
        q: 'Which kitchen staples support natural thyroid conversion?',
        a: 'Soaked coriander seeds, Brazil nuts or pumpkin seeds for selenium & zinc, and small amounts of traditional cow ghee help steady endocrine function.',
      },
    ],
    recipeSlugs: [
      'golden-turmeric-moong-khichdi',
      'amla-ginger-tulsi-elixir',
      'sourdough-avocado-egg-toast',
      'rajma-tikki',
    ],
    relatedProgramSlug: 'hormonal',
    programBannerTitle: 'Tired of sluggish mornings despite normal TSH?',
    programBannerSubtitle:
      'Work 1:1 with Lovneet’s team on our Hormonal Health program tailored to thyroid function.',
    seoTitle: 'Thyroid Nutrition Hub | Hypothyroidism & Hashimoto’s Care',
    seoDescription:
      'Practical nutrition strategies for thyroid health, T3 conversion, medication spacing, and steady daily energy.',
  },
  {
    slug: 'gut-health',
    title: 'Gut health',
    eyebrow: 'GUT & DIGESTIVE HEALTH',
    headline: 'Gut health, without living in fear of food.',
    heroDescription:
      'Understand bloating, acidity, sluggish motility, and why calming your gut lining starts with meal rhythm, warmth, and simple fermented staples.',
    topics: ['Bloating & acidity', 'IBS support', 'Microbiome', 'Fermented foods'],
    startHereSlugs: [
      'gentle-gut-microbiome-protocol-bloating',
      'indian-superfoods-for-thyroid-and-energy',
      'pcos-diet-normal-indian-day',
    ],
    faqs: [
      {
        q: 'Why does bloating get progressively worse by evening?',
        a: 'Rushed lunches, erratic water timing, low digestive enzyme tone, and fermented residue buildup through the day frequently peak after 5 PM.',
      },
      {
        q: 'Are curd and buttermilk safe if I experience gas?',
        a: 'Fresh spiced chaas with roasted cumin and ajwain at lunch is often far gentler than cold packaged yogurt at night.',
      },
      {
        q: 'Should I start taking daily probiotic capsules?',
        a: 'Food-based ferments like homemade kanji, soaked grains, and gentle fiber diversity come first; clinical strains are chosen only for specific patterns.',
      },
      {
        q: 'What does a calming gut dinner look like?',
        a: 'Warm, cooked, well-spiced foods eaten 2–3 hours before sleep—such as yellow moong dal khichdi with ghee and jeera—help overnight gut repair.',
      },
    ],
    recipeSlugs: [
      'golden-turmeric-moong-khichdi',
      'amla-ginger-tulsi-elixir',
      'rajma-tikki',
      'roasted-makhana-mint-trail',
    ],
    relatedProgramSlug: 'gut-holistic',
    programBannerTitle: 'Ready to settle daily bloating for good?',
    programBannerSubtitle:
      'Discover structured root-cause relief inside our Gut & Holistic Health program.',
    seoTitle: 'Gut Health Hub | Bloating, Acidity & Microbiome Care',
    seoDescription:
      'Clinical nutrition guides and soothing Indian recipes for bloating, reflux, IBS relief, and microbiome balance.',
  },
  {
    slug: 'weight',
    title: 'Weight & metabolic',
    eyebrow: 'WEIGHT & METABOLIC HEALTH',
    headline: 'Sustainable weight care, free from rebound.',
    heroDescription:
      'Why severe calorie deficits slow metabolic rate, and how stabilizing post-meal glucose, sleep recovery, and protein builds lasting composition change.',
    topics: ['Metabolism', 'Blood sugar', 'Sustainable fat loss', 'Home meals'],
    startHereSlugs: [
      'why-counting-calories-fails-hormonal-imbalance',
      'insulin-link-pcos-plans-miss',
      'pcos-diet-normal-indian-day',
    ],
    faqs: [
      {
        q: 'Why do I plateau even on a 1,200-calorie diet?',
        a: 'Chronic under-fueling raises cortisol and signals the body to conserve energy while shedding muscle mass instead of visceral fat.',
      },
      {
        q: 'What helps stubborn belly weight without endless cardio?',
        a: 'Evening meal timing, strength resistance twice a week, adequate protein at breakfast, and stabilizing cortisol sleep rhythms drive real change.',
      },
      {
        q: 'How much protein should I aim for in vegetarian Indian meals?',
        a: 'Anchoring every meal around soaked dals, besan, paneer, dahi, tofu, or sprouted legumes builds comfortable fullness and protects lean muscle.',
      },
      {
        q: 'Can social dinners or weddings still fit inside a weight program?',
        a: 'Yes—we plan simple buffer meals before and after social events so progress survives real life.',
      },
    ],
    recipeSlugs: [
      'rajma-tikki',
      'quinoa-herb-clinical-bowl',
      'roasted-makhana-mint-trail',
      'sourdough-avocado-egg-toast',
    ],
    relatedProgramSlug: 'weight-metabolic',
    programBannerTitle: 'Want a weight plan that respects your real schedule?',
    programBannerSubtitle:
      'Explore Weight & Metabolic Health for calm, clinician-led guidance.',
    seoTitle: 'Weight & Metabolic Health Hub | Nutrition by Lovneet',
    seoDescription:
      'Evidence-based weight care rooted in Indian kitchens, metabolic stability, and sustainable nutrition.',
  },
  {
    slug: 'motherhood',
    title: 'Motherhood & fertility',
    eyebrow: 'MOTHERHOOD & FERTILITY',
    headline: 'Nourishing motherhood, one gentle phase at a time.',
    heroDescription:
      'Practical nutrition for egg quality, gestational blood sugar, trimester cravings, postpartum tissue repair, and calm early lactation.',
    topics: ['Conception', 'Pregnancy', 'Gestational care', 'Postpartum'],
    startHereSlugs: [
      'what-pcos-actually-is',
      'indian-superfoods-for-thyroid-and-energy',
      'gentle-gut-microbiome-protocol-bloating',
    ],
    faqs: [
      {
        q: 'When should preconception nutrition ideally start?',
        a: 'Ideally 3–4 months prior to trying to conceive, giving folate, iron stores, and blood sugar stability time to support egg and sperm quality.',
      },
      {
        q: 'What helps morning sickness when warm cooked meals feel overwhelming?',
        a: 'Small dry morning bites like lightly spiced roasted makhana, soaked almonds, lemon-ginger sips, and cool fruit yogurt often stay down better.',
      },
      {
        q: 'Are traditional gondh and ajwain postpartum foods actually helpful?',
        a: 'When properly portioned with protein and hydration, warming ajwain infusions and nut-seed laddoos support digestion and postpartum recovery.',
      },
      {
        q: 'Can I safely balance gestational diabetes on vegetarian home meals?',
        a: 'Yes—food ordering (vegetables and protein before carbs) keeps post-meal glucose stable without depriving growing babies.',
      },
    ],
    recipeSlugs: [
      'golden-turmeric-moong-khichdi',
      'ragi-banana-kids-pancakes',
      'rajma-tikki',
      'amla-ginger-tulsi-elixir',
    ],
    relatedProgramSlug: 'mothers',
    programBannerTitle: 'Looking for reassuring trimester-by-trimester guidance?',
    programBannerSubtitle:
      'See how Mothers & Mothers-to-be supports pregnancy, gestational care, and postpartum recovery.',
    seoTitle: 'Motherhood, Fertility & Postpartum Hub | Nutrition by Lovneet',
    seoDescription:
      'Clinical nutrition for fertility, pregnancy, gestational sugar balance, and restorative postpartum care.',
  },
  {
    slug: 'skin-hair',
    title: 'Skin & hair',
    eyebrow: 'SKIN & HAIR NOURISHMENT',
    headline: 'Clear skin and resilient hair start below the surface.',
    heroDescription:
      'Understand how iron ferritin, insulin surges, gut absorption, and antioxidant spices shape breakout cycles and hair follicle strength.',
    topics: ['Adult acne', 'Hair thinning', 'Ferritin & zinc', 'Skin barrier'],
    startHereSlugs: [
      'what-pcos-actually-is',
      'gentle-gut-microbiome-protocol-bloating',
      'indian-superfoods-for-thyroid-and-energy',
    ],
    faqs: [
      {
        q: 'Why do chin and jawline breakouts flare right before my period?',
        a: 'Late-luteal progesterone drops paired with post-meal insulin peaks elevate sebum production—targeted glycemic pairing and zinc calm flare intensity.',
      },
      {
        q: 'Does low serum ferritin cause diffuse hair shedding even without anemia?',
        a: 'Yes. Hemoglobin can appear borderline normal while stored iron (ferritin) sits too low to sustain active hair growth phases.',
      },
      {
        q: 'Which kitchen foods support natural collagen formation?',
        a: 'Fresh amla, seasonal berries, hibiscus tea, clean protein sources, and copper/zinc-rich pumpkin & sesame seeds work together naturally.',
      },
      {
        q: 'How soon do dietary shifts reflect on skin?',
        a: 'Inflammatory redness often softens in 3–5 weeks as glycemic spikes calm; deeper hair follicle recovery unfolds across 2–3 months.',
      },
    ],
    recipeSlugs: [
      'amla-ginger-tulsi-elixir',
      'quinoa-herb-clinical-bowl',
      'rajma-tikki',
      'roasted-makhana-mint-trail',
    ],
    relatedProgramSlug: 'skin-hair',
    programBannerTitle: 'Want to treat breakouts or hair shedding internally?',
    programBannerSubtitle:
      'Explore Skin & Hair care for personalized lab-guided nourishment.',
    seoTitle: 'Skin & Hair Nutrition Hub | Nutrition by Lovneet',
    seoDescription:
      'Clinical nutrition for hormonal acne, hair thinning, ferritin restoration, and skin barrier health.',
  },
];

const HUB_ALIASES: Record<string, string> = {
  'weight-metabolic': 'weight',
  'motherhood-fertility': 'motherhood',
  articles: 'pcos-hormones',
};

export function getHealthHubBySlug(slug: string): HealthHub | undefined {
  const canonical = HUB_ALIASES[slug] || slug;
  return HEALTH_HUBS.find((h) => h.slug === canonical);
}
