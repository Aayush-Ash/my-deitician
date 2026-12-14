import { NextResponse } from 'next/server';

export interface EnquirySubmission {
  clientName?: string;
  name?: string;
  email?: string;
  replyVia?: 'email' | 'whatsapp';
  whatsappNumber?: string;
  whatsapp?: string;
  program?: string;
  topics?: string[];
  notes?: string;
  note?: string;
  source?: string;
  hasRecentReports?: boolean;
  underDoctorCare?: boolean;
  // Legacy optional fields
  dietitianName?: string;
  consultationType?: string;
  date?: string;
  timeSlot?: string;
  phone?: string;
  sendWhatsAppAlert?: boolean;
}

export async function POST(request: Request) {
  try {
    const data: EnquirySubmission = await request.json();

    const name = (data.clientName || data.name || '').trim();
    const email = (data.email || '').trim();
    const whatsappNumber = (
      data.whatsappNumber ||
      data.whatsapp ||
      data.phone ||
      ''
    ).trim();
    const isHomeInline = data.source === 'home-inline-enquiry';

    if (isHomeInline) {
      const digits = whatsappNumber.replace(/\D/g, '');
      if (!name || name.length < 2 || digits.length < 10) {
        return NextResponse.json(
          { error: 'Please provide your name and a valid WhatsApp number with country code.' },
          { status: 400 }
        );
      }
    } else if (!name || !email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please provide a valid name and email address.' },
        { status: 400 }
      );
    }

    const replyVia = isHomeInline ? 'whatsapp' : data.replyVia || 'email';

    if (!isHomeInline && replyVia === 'whatsapp' && whatsappNumber.length < 8) {
      return NextResponse.json(
        {
          error:
            'Please provide a valid WhatsApp number including your country code.',
        },
        { status: 400 }
      );
    }

    const reference = `NBL-${Math.floor(100000 + Math.random() * 900000)}`;
    const programSummary =
      data.program ||
      (Array.isArray(data.topics) && data.topics.length > 0
        ? data.topics.join(', ')
        : data.consultationType) ||
      'General enquiry';

    if (replyVia === 'whatsapp' || data.sendWhatsAppAlert) {
      console.log(
        `[Care Team Desk] Enquiry ${reference} from ${name} (${whatsappNumber}) via WhatsApp`
      );
    } else {
      console.log(
        `[Care Team Desk] Enquiry ${reference} from ${name} (${email}) via Email`
      );
    }

    return NextResponse.json({
      success: true,
      bookingReference: reference,
      message:
        'Your consultation request has been received cleanly by Lovneet’s care team.',
      details: {
        reference,
        clientName: name,
        email: email || undefined,
        replyVia,
        whatsappNumber: whatsappNumber || undefined,
        program: programSummary,
        hasRecentReports: Boolean(data.hasRecentReports),
        underDoctorCare: Boolean(data.underDoctorCare),
        status: 'RECEIVED',
      },
    });
  } catch (error) {
    console.error('Enquiry processing error:', error);
    return NextResponse.json(
      { error: 'Unable to send your request right now.' },
      { status: 500 }
    );
  }
}
