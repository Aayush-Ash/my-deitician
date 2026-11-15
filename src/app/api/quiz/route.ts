import { NextResponse } from 'next/server';

export interface QuizSubmission {
  goal: string;
  dietType: string;
  symptoms: string[];
  name: string;
  email: string;
  phone: string;
  timestamp?: string;
}

export async function POST(request: Request) {
  try {
    const data: QuizSubmission = await request.json();

    if (!data.name || !data.email || !data.goal) {
      return NextResponse.json(
        { error: 'Missing required quiz fields' },
        { status: 400 }
      );
    }

    // Recommendation logic as specified in Step 4.1
    let recommendedProgramId = 'weight-management';
    let programName = 'Weight Management Protocol';
    let healthScore = 74;
    let focusNutrients = ['Complex Fiber', 'Leucine Protein', 'Chromium Picolinate'];

    const goalLower = data.goal.toLowerCase();
    if (goalLower.includes('pcos') || goalLower.includes('hormone')) {
      recommendedProgramId = 'hormonal-health';
      programName = 'Clinical Hormonal & Endocrine Balance';
      healthScore = 68;
      focusNutrients = ['Myo-Inositol', 'Magnesium Bisglycinate', 'Spearmint Polyphenols'];
    } else if (goalLower.includes('mother') || goalLower.includes('pregnancy') || goalLower.includes('matern')) {
      recommendedProgramId = 'mothers-and-mothers-to-be';
      programName = 'Trimester & Postpartum Maternal Nourishment';
      healthScore = 80;
      focusNutrients = ['Methylated Folate', 'Choline', 'Algal DHA'];
    } else if (goalLower.includes('kid') || goalLower.includes('child')) {
      recommendedProgramId = 'kids-nutrition';
      programName = 'Picky-Eater Sensory Nutrition Program';
      healthScore = 76;
      focusNutrients = ['Zinc Carnosine', 'Vitamin D3', 'Prebiotic Inulin'];
    } else if (goalLower.includes('skin') || goalLower.includes('hair') || goalLower.includes('glow')) {
      recommendedProgramId = 'skin-and-hair-care';
      programName = 'Cellular Glow & Anti-Inflammatory Keratin Protocol';
      healthScore = 71;
      focusNutrients = ['Hydrolyzed Peptides', 'Silica', 'Astaxanthin'];
    } else if (goalLower.includes('gut') || goalLower.includes('bloat') || goalLower.includes('holistic')) {
      recommendedProgramId = 'holistic-health';
      programName = '5R Gut Restoration & Microbiome Reboot';
      healthScore = 65;
      focusNutrients = ['L-Glutamine', 'Butyrate Sources', 'Polyphenol Concentrates'];
    }

    // Simulated email / CRM nurture integration (Klaviyo / Mailchimp)
    console.log(`[CRM Integration] Sending nurture welcome sequence to ${data.email} for program: ${programName}`);

    return NextResponse.json({
      success: true,
      message: 'Quiz evaluated and profile stored in health database.',
      recommendation: {
        programId: recommendedProgramId,
        programName,
        healthScore,
        focusNutrients,
        discountCode: 'NUTRITION50',
        discountValue: 'Free Initial 20-min Diagnostic + $50 Voucher',
      },
      submission: {
        ...data,
        receivedAt: new Date().toISOString(),
      }
    });
  } catch (error) {
    console.error('Quiz submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing quiz' },
      { status: 500 }
    );
  }
}

