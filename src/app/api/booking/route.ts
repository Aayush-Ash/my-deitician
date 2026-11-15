import { NextResponse } from 'next/server';

export interface BookingSubmission {
  dietitianName: string;
  consultationType: string;
  date: string;
  timeSlot: string;
  clientName: string;
  email: string;
  phone: string;
  currency: 'USD' | 'INR';
  paymentGateway: 'stripe' | 'razorpay';
  notes?: string;
  sendWhatsAppAlert: boolean;
}

export async function POST(request: Request) {
  try {
    const data: BookingSubmission = await request.json();

    if (!data.clientName || !data.email || !data.date || !data.timeSlot) {
      return NextResponse.json(
        { error: 'Missing required booking details' },
        { status: 400 }
      );
    }

    const bookingReference = `MYD-${Math.floor(100000 + Math.random() * 900000)}`;

    // Simulated WhatsApp Business API (Twilio / Gallabox) & SMS Gateway (Msg91)
    if (data.sendWhatsAppAlert) {
      console.log(`[WhatsApp API] Sent confirmation to ${data.phone}: "Hello ${data.clientName}, your 1-on-1 consultation with ${data.dietitianName} is confirmed for ${data.date} at ${data.timeSlot}."`);
    }

    // Generate iCal format string for instant calendar sync
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//MyDietician//Virtual Consultation//EN
BEGIN:VEVENT
UID:${bookingReference}@mydietician.com
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART;VALUE=DATE-TIME:20261120T100000Z
DTEND;VALUE=DATE-TIME:20261120T104500Z
SUMMARY:MyDietician Video Consultation with ${data.dietitianName}
DESCRIPTION:Ref: ${bookingReference}. 45-min clinical nutrition review. Please keep your recent bloodwork handy.
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    return NextResponse.json({
      success: true,
      bookingReference,
      message: 'Consultation successfully reserved and synced with clinical calendar.',
      details: {
        ...data,
        status: 'CONFIRMED',
        videoMeetingUrl: `https://meet.mydietician.com/room/${bookingReference}`,
        icsDataUri: `data:text/calendar;charset=utf8,${encodeURIComponent(icsContent)}`,
      }
    });
  } catch (error) {
    console.error('Booking processing error:', error);
    return NextResponse.json(
      { error: 'Internal server error processing booking' },
      { status: 500 }
    );
  }
}

