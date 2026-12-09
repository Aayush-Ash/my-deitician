export interface StructuredIngredient {
  item: string;
  metricQty?: number;
  metricUnit?: string;
  cupQty?: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  category: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner' | 'Drinks';
  prepTime: string;
  cookTime: string;
  time: string;
  timeBucket: 'Under 15 mins' | '15-30 mins' | '30+ mins';
  servings: number;
  calories: number;
  protein: string;
  carbs: string;
  fats: string;
  fiber: string;
  image: string;
  description: string;
  goals: string[];
  dietTypes: string[];
  dietTags: string[];
  whyLovneetLikesIt: string;
  structuredIngredients: StructuredIngredient[];
  ingredients: string[];
  steps: string[];
  makeItYours: string[];
  nutritionistNote: string;
  goodFor: { label: string; hubSlug: string }[];
}

export const RECIPES: Recipe[] = [
  {
    id: 'r0',
    slug: 'rajma-tikki',
    title: 'Spiced Rajma & Oats Tikki',
    category: 'Snacks',
    prepTime: '15 mins',
    cookTime: '12 mins',
    time: '27 mins',
    timeBucket: '15-30 mins',
    servings: 4,
    calories: 165,
    protein: '9g',
    carbs: '22g',
    fats: '4g',
    fiber: '6g',
    image: '/images/cropped/prog-4.png',
    description:
      'Crisp pan-seared kidney bean and rolled-oat patties spiced with roasted cumin, fresh coriander, and ginger—steadying afternoon blood sugar without deep frying.',
    goals: ['PCOS & Hormones', 'Weight & Metabolic', 'Gut health'],
    dietTypes: ['Vegetarian', 'Vegan', 'High protein'],
    dietTags: ['Vegan', 'PCOS-Friendly', 'High Fiber'],
    whyLovneetLikesIt:
      'Kidney beans deliver slow-digesting starch alongside plant protein and potassium—turning tea-time cravings into a steady hormone-friendly bridge before dinner.',
    structuredIngredients: [
      { item: 'Boiled red kidney beans (rajma), drained and mashed', metricQty: 260, metricUnit: 'g', cupQty: '1.5 cups' },
      { item: 'Rolled oats, coarsely pulsed', metricQty: 45, metricUnit: 'g', cupQty: '0.5 cup' },
      { item: 'Finely chopped onion and fresh coriander', metricQty: 60, metricUnit: 'g', cupQty: '0.5 cup' },
      { item: 'Grated ginger, green chili & roasted jeera powder', metricQty: 12, metricUnit: 'g', cupQty: '1 tbsp' },
      { item: 'Cold-pressed groundnut oil or ghee for pan-searing', metricQty: 10, metricUnit: 'ml', cupQty: '2 tsp' },
    ],
    ingredients: [
      '1.5 cups boiled red kidney beans (rajma), drained and mashed',
      '1/2 cup rolled oats, coarsely pulsed',
      '1/2 cup finely chopped onion & fresh coriander',
      '1 tbsp grated ginger, green chili & roasted cumin powder',
      '2 tsp cold-pressed oil or cow ghee for searing',
    ],
    steps: [
      'Pat boiled rajma very dry before mashing lightly so some bite remains.',
      'Fold in pulsed oats, onion, coriander, ginger, roasted cumin, and rock salt.',
      'Shape into 8 flat tikkis; rest 5 minutes so oats absorb moisture cleanly.',
      'Pan-sear on a cast-iron tawa with brushed oil for 5–6 minutes per side until crisp golden.',
      'Serve warm alongside fresh mint-coriander chutney.',
    ],
    makeItYours: [
      'Gluten-free swap: replace rolled oats with roasted besan (gram flour).',
      'Gut-sensitive version: skip raw onion and add a pinch of hing and ajwain.',
      'Extra protein boost: tuck 30g grated paneer into the tikki mix.',
    ],
    nutritionistNote:
      'High resistant starch in cooled & reheated rajma nourishes beneficial butyrate-producing gut bacteria while keeping insulin levels calm.',
    goodFor: [
      { label: 'PCOS & hormones', hubSlug: 'pcos-hormones' },
      { label: 'Weight & metabolic', hubSlug: 'weight' },
      { label: 'Gut health', hubSlug: 'gut-health' },
    ],
  },
  {
    id: 'r1',
    slug: 'amla-ginger-tulsi-elixir',
    title: 'Amla, Ginger & Tulsi Morning Elixir',
    category: 'Drinks',
    prepTime: '5 mins',
    cookTime: '0 mins',
    time: '5 mins',
    timeBucket: 'Under 15 mins',
    servings: 1,
    calories: 45,
    protein: '1g',
    carbs: '9g',
    fats: '0g',
    fiber: '3g',
    image: '/images/cropped/book-drinks.png',
    description:
      'Fresh Indian gooseberry blended with ginger and holy basil to brighten digestion, collagen synthesis, and iron absorption.',
    goals: ['Skin & Hair', 'Gut health', 'PCOS & Hormones'],
    dietTypes: ['Vegetarian', 'Vegan', 'Gluten free'],
    dietTags: ['Vegan', 'Gut-Friendly', 'Immunity'],
    whyLovneetLikesIt:
      'Heat-stable vitamin C in fresh amla pairs smoothly with gingerol to gently wake up morning digestion without caffeinated jitteriness.',
    structuredIngredients: [
      { item: 'Fresh amla (Indian gooseberries), deseeded', metricQty: 60, metricUnit: 'g', cupQty: '2 whole' },
      { item: 'Fresh ginger root, peeled', metricQty: 6, metricUnit: 'g', cupQty: '0.5 inch' },
      { item: 'Fresh tulsi (holy basil) leaves', metricQty: 5, metricUnit: 'g', cupQty: '6 leaves' },
      { item: 'Room-temperature filtered water', metricQty: 150, metricUnit: 'ml', cupQty: '2/3 cup' },
      { item: 'Pinch of kala namak & roasted jeera', metricQty: 2, metricUnit: 'g', cupQty: '1 pinch' },
    ],
    ingredients: [
      '2 fresh amla (Indian gooseberries), deseeded and chopped',
      '1/2 inch fresh ginger root',
      '6 fresh tulsi leaves',
      '150 ml filtered water',
      'Pinch of black salt & roasted cumin',
    ],
    steps: [
      'Combine chopped amla, ginger, tulsi leaves, and water in a high-speed blender.',
      'Blend 25 seconds until vibrant green and frothy.',
      'Strain lightly if preferred, or sip unfiltered for gentle soluble fiber.',
      'Finish with roasted cumin and black salt.',
    ],
    makeItYours: [
      'Add a 1/4 tsp soaked chia seeds for extra morning satiety.',
      'Swap tulsi with fresh mint leaves in peak summer months.',
    ],
    nutritionistNote:
      'Rich in polyphenols that protect hair follicles and calm low-grade inflammation.',
    goodFor: [
      { label: 'Skin & hair', hubSlug: 'skin-hair' },
      { label: 'Gut health', hubSlug: 'gut-health' },
    ],
  },
  {
    id: 'r2',
    slug: 'quinoa-herb-clinical-bowl',
    title: 'Quinoa, Moong & Sautéed Herb Bowl',
    category: 'Lunch',
    prepTime: '10 mins',
    cookTime: '10 mins',
    time: '20 mins',
    timeBucket: '15-30 mins',
    servings: 2,
    calories: 360,
    protein: '17g',
    carbs: '38g',
    fats: '13g',
    fiber: '9g',
    image: '/images/cropped/prog-1.png',
    description:
      'Warm sprouted moong, quinoa, lightly sautéed greens, and toasted seeds dressed in lemon and cold-pressed olive oil.',
    goals: ['PCOS & Hormones', 'Weight & Metabolic', 'Skin & Hair'],
    dietTypes: ['Vegetarian', 'Vegan', 'High protein', 'Gluten free'],
    dietTags: ['PCOS-Friendly', 'High-Fiber', 'Anti-Inflammatory'],
    whyLovneetLikesIt:
      'Every macronutrient shows up in clean balance so afternoons stay steady—zero post-lunch brain fog or sweet cravings.',
    structuredIngredients: [
      { item: 'Cooked white or tri-color quinoa', metricQty: 160, metricUnit: 'g', cupQty: '1 cup' },
      { item: 'Steamed green moong sprouts', metricQty: 140, metricUnit: 'g', cupQty: '1 cup' },
      { item: 'Spinach, zucchini & bell peppers', metricQty: 150, metricUnit: 'g', cupQty: '2 cups' },
      { item: 'Cold-pressed olive oil + fresh lemon juice', metricQty: 20, metricUnit: 'ml', cupQty: '1.5 tbsp' },
      { item: 'Toasted pumpkin & sesame seeds', metricQty: 15, metricUnit: 'g', cupQty: '2 tbsp' },
    ],
    ingredients: [
      '1 cup cooked quinoa',
      '1 cup steamed green moong sprouts',
      '2 cups sautéed spinach, zucchini & peppers',
      '1.5 tbsp olive oil & fresh lemon dressing',
      '2 tbsp toasted pumpkin & sesame seeds',
    ],
    steps: [
      'Lightly sauté chopped greens with turmeric and garlic for 3 minutes until bright tender.',
      'Layer warm quinoa and steamed moong sprouts in serving bowls.',
      'Spoon greens over top, whisk olive oil with lemon & black pepper, and drizzle.',
      'Finish with toasted seeds.',
    ],
    makeItYours: [
      'Swap quinoa cleanly with cooked foxtail millet (kangni) or hand-pounded rice.',
      'Add crumbled homemade paneer for higher post-workout protein.',
    ],
    nutritionistNote:
      'Zinc and selenium from pumpkin and sesame seeds directly aid progesterone and thyroid conversion.',
    goodFor: [
      { label: 'PCOS & hormones', hubSlug: 'pcos-hormones' },
      { label: 'Weight & metabolic', hubSlug: 'weight' },
    ],
  },
  {
    id: 'r3',
    slug: 'golden-turmeric-moong-khichdi',
    title: 'Golden Haldi & Jeera Moong Khichdi',
    category: 'Dinner',
    prepTime: '10 mins',
    cookTime: '20 mins',
    time: '30 mins',
    timeBucket: '15-30 mins',
    servings: 2,
    calories: 310,
    protein: '14g',
    carbs: '44g',
    fats: '8g',
    fiber: '7g',
    image: '/images/cropped/prog-6.png',
    description:
      'A deeply restorative, easy-to-digest yellow moong & aged rice khichdi tempered with A2 ghee, asafoetida, and raw haldi.',
    goals: ['Gut health', 'Motherhood & Fertility', 'Thyroid'],
    dietTypes: ['Vegetarian', 'Gluten free'],
    dietTags: ['Gut-Restoring', 'Comfort Food', 'Light Dinner'],
    whyLovneetLikesIt:
      'Classic tridoshic nourishment that rests overworked digestion, repairs gut lining overnight, and stabilizes morning cortisol.',
    structuredIngredients: [
      { item: 'Yellow split moong dal, soaked 30 mins', metricQty: 100, metricUnit: 'g', cupQty: '0.5 cup' },
      { item: 'Hand-pounded or aged basmati rice, soaked', metricQty: 80, metricUnit: 'g', cupQty: '0.5 cup' },
      { item: 'A2 cow ghee for tempering', metricQty: 15, metricUnit: 'g', cupQty: '1 tbsp' },
      { item: 'Cumin seeds, grated ginger, hing & turmeric', metricQty: 10, metricUnit: 'g', cupQty: '1 tbsp' },
      { item: 'Finely diced bottle gourd (lauki)', metricQty: 120, metricUnit: 'g', cupQty: '1 cup' },
    ],
    ingredients: [
      '1/2 cup soaked yellow split moong dal',
      '1/2 cup hand-pounded or aged rice',
      '1 cup diced lauki (bottle gourd)',
      '1 tbsp A2 ghee with cumin, ginger, hing & turmeric',
    ],
    steps: [
      'Wash and soak dal and rice together for 30 minutes.',
      'Warm ghee in a pressure cooker; bloom cumin seeds, hing, ginger, and turmeric.',
      'Stir in lauki, drained dal, rice, and 3.5 cups warm water; pressure cook 2 whistles.',
      'Finish with fresh coriander leaves and serve warm.',
    ],
    makeItYours: [
      'Add a spoonful of ajwain during postpartum recovery.',
      'Stir in steamed spinach leaves right after opening the lid.',
    ],
    nutritionistNote:
      'Butyrate in traditional cow ghee paired with soothing soluble dal proteins makes an ideal gentle dinner.',
    goodFor: [
      { label: 'Gut health', hubSlug: 'gut-health' },
      { label: 'Motherhood & fertility', hubSlug: 'motherhood' },
    ],
  },
  {
    id: 'r4',
    slug: 'sourdough-avocado-egg-toast',
    title: 'Fermented Sourdough, Avocado & Herb Egg Toast',
    category: 'Breakfast',
    prepTime: '5 mins',
    cookTime: '5 mins',
    time: '10 mins',
    timeBucket: 'Under 15 mins',
    servings: 1,
    calories: 340,
    protein: '16g',
    carbs: '26g',
    fats: '18g',
    fiber: '6g',
    image: '/images/cropped/prog-5.png',
    description:
      'Long-fermented sourdough topped with smashed avocado, pasture-raised egg, lemon zest, and toasted sesame.',
    goals: ['Thyroid', 'Weight & Metabolic', 'Skin & Hair'],
    dietTypes: ['Egg-based', 'High protein'],
    dietTags: ['Morning Fuel', 'Thyroid-Friendly', 'High Protein'],
    whyLovneetLikesIt:
      'Long fermentation partially breaks down phytic acid and gluten peptides while yolk choline supports liver and hormone balance.',
    structuredIngredients: [
      { item: 'True fermented sourdough bread slice', metricQty: 55, metricUnit: 'g', cupQty: '1 thick slice' },
      { item: 'Ripe avocado, mashed with lemon', metricQty: 65, metricUnit: 'g', cupQty: '0.5 small' },
      { item: 'Eggs, softly poached or boiled', metricQty: 100, metricUnit: 'g', cupQty: '2 eggs' },
      { item: 'Black sesame, chili flakes & cracked pepper', metricQty: 5, metricUnit: 'g', cupQty: '1 tsp' },
    ],
    ingredients: [
      '1 slice slow-fermented sourdough toast',
      '1/2 ripe avocado, mashed with lemon',
      '2 soft-boiled or poached eggs',
      'Toasted sesame & black pepper',
    ],
    steps: [
      'Toast sourdough until crisp gold.',
      'Mash avocado gently with lemon juice and rock salt; spread generously.',
      'Top with warm eggs, black sesame, and cracked black pepper.',
    ],
    makeItYours: [
      'Vegetarian swap: replace eggs with spiced pan-seared paneer slices.',
      'Dairy-free & gluten-free swap: serve over warm ragi dosa instead of toast.',
    ],
    nutritionistNote:
      '20g-level protein mornings keep cortisol balanced and cravings silent until lunch.',
    goodFor: [
      { label: 'Thyroid care', hubSlug: 'thyroid' },
      { label: 'Weight & metabolic', hubSlug: 'weight' },
    ],
  },
  {
    id: 'r5',
    slug: 'roasted-makhana-mint-trail',
    title: 'Curry Leaf & Mint Roasted Makhana Jar',
    category: 'Snacks',
    prepTime: '3 mins',
    cookTime: '8 mins',
    time: '11 mins',
    timeBucket: 'Under 15 mins',
    servings: 2,
    calories: 145,
    protein: '5g',
    carbs: '18g',
    fats: '6g',
    fiber: '3g',
    image: '/images/cropped/prog-3.png',
    description:
      'Slow-roasted fox nuts crisped in a drop of ghee with dried mint, curry leaves, and soaked pumpkin seeds for 4 PM desk hunger.',
    goals: ['PCOS & Hormones', 'Weight & Metabolic', 'Motherhood & Fertility'],
    dietTypes: ['Vegetarian', 'Gluten free'],
    dietTags: ['Travel Snack', 'Magnesium Rich', 'Gluten Free'],
    whyLovneetLikesIt:
      'Lighter on digestion than fried namkeen while delivering gentle magnesium and plant protein to curb late-afternoon stress snacking.',
    structuredIngredients: [
      { item: 'Fox nuts (makhana)', metricQty: 40, metricUnit: 'g', cupQty: '2 cups' },
      { item: 'Pumpkin seeds', metricQty: 20, metricUnit: 'g', cupQty: '2 tbsp' },
      { item: 'A2 cow ghee', metricQty: 8, metricUnit: 'g', cupQty: '1.5 tsp' },
      { item: 'Crispy curry leaves, dried mint & chaat masala', metricQty: 6, metricUnit: 'g', cupQty: '1 tbsp' },
    ],
    ingredients: [
      '2 cups makhana (fox nuts)',
      '2 tbsp pumpkin seeds',
      '1.5 tsp A2 ghee',
      'Curry leaves, dried mint & rock salt',
    ],
    steps: [
      'Dry-roast makhana on low heat for 6 minutes until crisp enough to crush between fingers.',
      'Push aside, warm ghee, crackle curry leaves and pumpkin seeds, and toss together.',
      'Dust with dried mint and rock salt; cool completely before jarring.',
    ],
    makeItYours: [
      'Keep vegan cleanly by substituting cold-pressed sesame oil.',
    ],
    nutritionistNote:
      'Smart travel companion for flights, school runs, and back-to-back client calls.',
    goodFor: [
      { label: 'PCOS & hormones', hubSlug: 'pcos-hormones' },
      { label: 'Weight & metabolic', hubSlug: 'weight' },
    ],
  },
  {
    id: 'r6',
    slug: 'ragi-banana-kids-pancakes',
    title: 'Ragi, Banana & Cardamom Mini Pancakes',
    category: 'Breakfast',
    prepTime: '5 mins',
    cookTime: '10 mins',
    time: '15 mins',
    timeBucket: 'Under 15 mins',
    servings: 2,
    calories: 230,
    protein: '7g',
    carbs: '34g',
    fats: '7g',
    fiber: '5g',
    image: '/images/cropped/prog-2.png',
    description:
      'Soft calcium-rich finger millet pancakes naturally sweetened with mashed elaichi banana and a pinch of cardamom—ideal for kids and busy mornings.',
    goals: ['Motherhood & Fertility', 'Gut health'],
    dietTypes: ['Vegetarian', 'Gluten free'],
    dietTags: ['Kid-Approved', 'Calcium Rich', 'No Refined Sugar'],
    whyLovneetLikesIt:
      'Turns calcium-dense ragi into a naturally sweet, zero-refined-sugar breakfast children happily finish in school tiffins.',
    structuredIngredients: [
      { item: 'Sprouted ragi (finger millet) flour', metricQty: 75, metricUnit: 'g', cupQty: '0.5 cup' },
      { item: 'Ripe banana, mashed smooth', metricQty: 100, metricUnit: 'g', cupQty: '1 medium' },
      { item: 'Milk or oat milk + a pinch of cardamom', metricQty: 120, metricUnit: 'ml', cupQty: '0.5 cup' },
      { item: 'Ghee for greasing the pan', metricQty: 8, metricUnit: 'g', cupQty: '1.5 tsp' },
    ],
    ingredients: [
      '1/2 cup sprouted ragi flour',
      '1 ripe banana, mashed smooth',
      '1/2 cup milk or unsweetened oat milk',
      'Pinch of green cardamom & cow ghee',
    ],
    steps: [
      'Whisk mashed banana, ragi flour, cardamom, and milk into a pourable batter.',
      'Spoon coin-sized pancakes onto a warm ghee-brushed pan.',
      'Flip gently when edges set and cook 2 minutes more.',
    ],
    makeItYours: [
      'Add 1 tbsp ground almond flour for extra omega fats and protein.',
    ],
    nutritionistNote:
      'Natural iron and calcium support growing bones without mid-morning sugar crashes.',
    goodFor: [
      { label: 'Motherhood & fertility', hubSlug: 'motherhood' },
      { label: 'Gut health', hubSlug: 'gut-health' },
    ],
  },
];

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  hubSlug: string;
  title: string;
  category: 'PCOS & Hormones' | 'Thyroid' | 'Gut Health' | 'Weight & Metabolic' | 'Motherhood' | 'Nutrition Science';
  readTime: string;
  date: string;
  author: string;
  summary: string;
  image: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  content: string[];
  relatedProgramSlug: string;
  tryRecipeSlug: string;
  sources: string[];
}

export const BLOGS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'pcos-diet-normal-indian-day',
    hubSlug: 'pcos-hormones',
    title: 'PCOS diet: what to eat on a normal Indian day',
    category: 'PCOS & Hormones',
    readTime: '6 min read',
    date: 'Nov 14, 2026',
    author: 'Lovneet Batra',
    summary:
      'What balanced Indian meals actually look like from waking elixirs to dinner—without imported powders, tiny portions, or quitting home staples.',
    image: '/images/cropped/prog-1.png',
    keyTakeaways: [
      'Start mornings with hydration, gentle anti-inflammatory spices, and protein rather than empty-stomach black coffee.',
      'Sequence lunch in order—fiber sabzi and protein dal/paneer alongside controlled grain portions—to flatten afternoon insulin spikes.',
      'A soothing, cooked dinner finished 2.5 hours before bed lowers overnight cortisol and helps morning hormonal rhythm.',
    ],
    sections: [
      {
        id: 'morning-window',
        heading: 'Setting a calm morning rhythm',
        paragraphs: [
          'For many women with PCOS, mornings begin in a rush: black coffee on an empty stomach followed hours later by refined toast. That fast caffeine-on-cortisol hit pushes blood sugar sharply upward before breakfast even starts.',
          'Instead, begin within 20 minutes of waking with soaked methi seeds or lukewarm water and 4–5 soaked almonds + walnuts. Follow within the hour with a warm protein anchor such as moong dal chilla with paneer, besan cheela with sautéed methi, or two softly cooked eggs alongside spiced greens.',
        ],
      },
      {
        id: 'midday-lunch',
        heading: 'Building the Indian lunch plate',
        paragraphs: [
          'Home-cooked dal, seasonal sabzi, curd, and roti or hand-pounded rice already hold ideal prebiotic and micronutrient building blocks—what shifts hormones is proportion and eating order.',
          'Start with 1 bowl of crunch or lightly cooked cucumber-carrot fiber, follow with generous protein (dal + curd or rajma + dahi), and keep grains sized comfortably to your afternoon movement rather than drowning a tiny spoon of sabzi under three rotis.',
        ],
      },
      {
        id: 'evening-dinner',
        heading: 'Tea-time bridges and lighter dinners',
        paragraphs: [
          'Between 4:30 and 6:00 PM, long gaps often drive intense sweet cravings. A planned snack like roasted makhana with pumpkin seeds, spiced rajma tikki, or spearmint infusion keeps evening hunger gentle so dinner doesn’t turn heavy.',
          'Keep dinners cooked, lighter on complex heavy legumes if digestion slows at night, and comfortably finished at least two hours prior to sleep.',
        ],
      },
    ],
    content: [
      'A clinical PCOS diet should look like real home food, not an exhausting spreadsheet.',
      'By aligning meal order, protein timing, and calming spices around Indian kitchens, hormonal resilience grows week after week.',
    ],
    relatedProgramSlug: 'hormonal',
    tryRecipeSlug: 'rajma-tikki',
    sources: [
      'Teede HJ et al., International Evidence-based Guideline for the Assessment and Management of PCOS (2023)',
      'Nutrients Journal: Glycemic Load & Insulin Sensitivity Patterns in South Asian Women',
    ],
  },
  {
    id: 'b2',
    slug: 'what-pcos-actually-is',
    hubSlug: 'pcos-hormones',
    title: 'What PCOS actually is (beyond ovaries)',
    category: 'PCOS & Hormones',
    readTime: '5 min read',
    date: 'Nov 09, 2026',
    author: 'Lovneet Batra',
    summary:
      'Why PCOS is fundamentally a whole-body metabolic, adrenal, and endocrine communication loop—and why shrinking calories alone rarely resolves cycles.',
    image: '/images/cropped/prog-5.png',
    keyTakeaways: [
      'Polycystic Ovary Syndrome is driven by endocrine communication across insulin, adrenal stress, inflammation, and ovarian signaling.',
      'Not every woman with PCOS carries excess weight—lean PCOS patterns rely heavily on cortisol and blood sugar swing management.',
      'Nourishing nutrient stores (vitamin D, magnesium, B-vitamins, omega-3s) supports healthy ovulatory rhythm naturally.',
    ],
    sections: [
      {
        id: 'beyond-ultrasound',
        heading: 'Why cysts on an ultrasound are only part of the picture',
        paragraphs: [
          'Multiple immature follicles seen on an ultrasound are often a downstream sign—not the primary trigger. When insulin or stress hormones signal too loudly, maturing follicles pause mid-way, interrupting regular ovulation and nudging testosterone higher.',
        ],
      },
      {
        id: 'four-drivers',
        heading: 'Identifying what drives your pattern',
        paragraphs: [
          'Clinically we see distinct drivers: insulin-dominant PCOS, stress/adrenal-driven patterns, inflammatory flares rooted in poor gut health, and post-pill transitions. Each needs thoughtful tailored care instead of one copied diet PDF.',
        ],
      },
    ],
    content: [
      'Understanding your root driver turns frightening diagnoses into calm, practical daily steps.',
    ],
    relatedProgramSlug: 'hormonal',
    tryRecipeSlug: 'quinoa-herb-clinical-bowl',
    sources: [
      'Endocrine Society Clinical Practice Updates on PCOS Phenotypes',
      'Journal of Clinical Endocrinology & Metabolism: Insulin-Ovarian Crosstalk',
    ],
  },
  {
    id: 'b3',
    slug: 'insulin-link-pcos-plans-miss',
    hubSlug: 'pcos-hormones',
    title: 'The insulin link most PCOS plans miss',
    category: 'PCOS & Hormones',
    readTime: '5 min read',
    date: 'Nov 02, 2026',
    author: 'Lovneet Batra',
    summary:
      'Normal fasting sugar does not automatically rule out insulin resistance. Here is why fasting insulin and post-meal pairing transform energy and cycles.',
    image: '/images/cropped/prog-4.png',
    keyTakeaways: [
      'Fasting glucose can look completely normal years before insulin resistance becomes obvious on routine screening.',
      'Elevated circulating insulin directly stimulates ovarian androgen production and dark skin patches or cravings.',
      'Even a 10-minute gentle walk after lunch and dinner dramatically eases cellular glucose uptake.',
    ],
    sections: [
      {
        id: 'fasting-trap',
        heading: 'Why normal fasting blood sugar can still mislead you',
        paragraphs: [
          'A standard lab report checks fasting glucose and HbA1c, yet your pancreas may be working twice as hard releasing extra insulin just to hold blood sugar normal. Testing fasting insulin alongside post-meal symptom tracking clarifies why afternoon fatigue and cravings hit.',
        ],
      },
      {
        id: 'simple-fixes',
        heading: 'Gentle daily shifts that sensitize cells',
        paragraphs: [
          'Adding soluble fiber before starch, choosing slow-fermented dals and millets, sleeping 7+ consistent hours, and walking 10 minutes after your largest meal ease insulin demand safely without starving.',
        ],
      },
    ],
    content: [
      'Calming insulin turns off excess androgen signaling naturally—often bringing noticeable clarity to skin, cravings, and cycles.',
    ],
    relatedProgramSlug: 'weight-metabolic',
    tryRecipeSlug: 'rajma-tikki',
    sources: [
      'Diabetes Care Review: Early Hyperinsulinemia in South Asian Metabolic Health',
    ],
  },
  {
    id: 'b4',
    slug: 'why-counting-calories-fails-hormonal-imbalance',
    hubSlug: 'weight',
    title: 'Why Counting Calories Fails When Hormones Are Involved',
    category: 'Weight & Metabolic',
    readTime: '5 min read',
    date: 'Oct 28, 2026',
    author: 'Lovneet Batra',
    summary:
      'Discover how insulin, cortisol, and thyroid signals regulate metabolism—and why blood sugar balance matters more than cutting portions blindly.',
    image: '/images/cropped/prog-4.png',
    keyTakeaways: [
      'Severe calorie deficits elevate cortisol and trigger metabolic conservation rather than healthy fat loss.',
      'Combining protein, fiber, and traditional Indian fats blunts glucose spikes naturally.',
      'Consistent early dinners restore overnight leptin and insulin sensitivity.',
    ],
    sections: [
      {
        id: 'metabolic-adaptation',
        heading: 'How aggressive deficits slow thyroid & recovery',
        paragraphs: [
          'Every strict low-calorie plan treats the human body like a static math equation. Under chronic stress and nutrient shortage, thyroid conversion dips and hunger hormones climb—leading directly to burnout.',
        ],
      },
    ],
    content: [
      'Lasting metabolic vitality comes from nourishment, circadian rhythm, and protein stability—not deprivation.',
    ],
    relatedProgramSlug: 'weight-metabolic',
    tryRecipeSlug: 'quinoa-herb-clinical-bowl',
    sources: ['American Journal of Clinical Nutrition: Metabolic Adaptation Studies'],
  },
  {
    id: 'b5',
    slug: 'gentle-gut-microbiome-protocol-bloating',
    hubSlug: 'gut-health',
    title: 'A Gentle Gut Protocol for Afternoon Bloating & Sluggishness',
    category: 'Gut Health',
    readTime: '6 min read',
    date: 'Oct 19, 2026',
    author: 'Lovneet Batra',
    summary:
      'Why rushing meals and iced drinks impair digestion—and simple fermented Indian habits that restore lightness safely.',
    image: '/images/cropped/prog-6.png',
    keyTakeaways: [
      'Chewing thoroughly and eating without screen distraction boosts digestive enzyme release.',
      'Warm fennel and roasted cumin water eases gas trapped after heavy lunches.',
      'Natural home ferments build diverse gut flora over time without expensive capsules.',
    ],
    sections: [
      {
        id: 'digestive-fire',
        heading: 'Small rhythm changes that settle bloating',
        paragraphs: [
          'Before eliminating healthy lentils or vegetables forever, check how fast meals are eaten, how much chilled water accompanies food, and whether late heavy snacks sit undigested overnight.',
        ],
      },
    ],
    content: [
      'When gut motility steadies, bloating fades and mood, immunity, and skin clarity lift alongside it.',
    ],
    relatedProgramSlug: 'gut-holistic',
    tryRecipeSlug: 'golden-turmeric-moong-khichdi',
    sources: ['Gastroenterology Clinical Practice: Lifestyle & Gut Motility'],
  },
  {
    id: 'b6',
    slug: 'indian-superfoods-for-thyroid-and-energy',
    hubSlug: 'thyroid',
    title: '5 Everyday Indian Pantry Foods for Thyroid & Natural Energy',
    category: 'Thyroid',
    readTime: '5 min read',
    date: 'Oct 12, 2026',
    author: 'Lovneet Batra',
    summary:
      'Practical kitchen staples—from soaked coriander seeds to amla, pumpkin seeds, and cow ghee—that nourish thyroid conversion.',
    image: '/images/cropped/prog-2.png',
    keyTakeaways: [
      'Soaked dhania seed water gently supports fluid balance and calming morning thyroid support.',
      'Selenium and zinc in soaked nuts and seeds serve as cofactors for active T3 conversion.',
      'Healthy saturated and monounsaturated fats help fat-soluble Vitamin A and D transport.',
    ],
    sections: [
      {
        id: 'pantry-support',
        heading: 'Using kitchen staples intentionally',
        paragraphs: [
          'You do not need expensive imported powders to support thyroid energy. Consistency with mineral-dense Indian ingredients plus proper morning medication timing makes a clear difference.',
        ],
      },
    ],
    content: [
      'Simple daily rituals compounded across months rebuild steady, unhurried vitality.',
    ],
    relatedProgramSlug: 'hormonal',
    tryRecipeSlug: 'sourdough-avocado-egg-toast',
    sources: ['Indian Journal of Endocrinology: Micronutrients & Thyroid Conversion'],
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
    subtitle: 'Understanding & managing your hormones.',
    icon: 'hormones',
  },
  {
    id: 'gut',
    title: 'Gut & Holistic Health',
    subtitle: 'Nurture your body from the inside out.',
    icon: 'gut',
  },
];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return RECIPES.find((r) => r.slug === slug);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOGS.find((b) => b.slug === slug);
}
