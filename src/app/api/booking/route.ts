import { NextResponse } from 'next/server';

export interface EnquirySubmission {
  clientName: string;
  email: string;
  replyVia?: 'email' | 'whatsapp';
  whatsappNumber?: string;
  program?: string;
  notes?: string;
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

    const name = (data.clientName || '').trim();
    const email = (data.email || '').trim();

    if (!name || !email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please provide a valid name and email address.' },
        { status: 400 }
      );
    }

    const replyVia = data.replyVia || 'email';
    const whatsappNumber = (data.whatsappNumber || data.phone || '').trim();

    if (replyVia === 'whatsapp' && whatsappNumber.length < 8) {
      return NextResponse.json(
        {
          error:
            'Please provide a valid WhatsApp number including your country code.',
        },
        { status: 400 }
      );
    }

    const reference = `NBL-${Math.floor(100000 + Math.random() * 900000)}`;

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
        email,
        replyVia,
        whatsappNumber: whatsappNumber || undefined,
        program: data.program || data.consultationType || 'General enquiry',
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
