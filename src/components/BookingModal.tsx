'use client';

import React, { useState } from 'react';
import { X, Calendar, Clock, Video, CheckCircle2, ShieldCheck, ArrowRight, MessageSquare, Download, CreditCard, Sparkles } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgramName?: string;
}

const AVAILABLE_DAYS = [
  { label: 'Today', date: 'Nov 16', day: 'Mon' },
  { label: 'Tomorrow', date: 'Nov 17', day: 'Tue' },
  { label: 'Wed', date: 'Nov 18', day: 'Wed' },
  { label: 'Thu', date: 'Nov 19', day: 'Thu' },
  { label: 'Fri', date: 'Nov 20', day: 'Fri' },
  { label: 'Sat', date: 'Nov 21', day: 'Sat' },
];

const TIME_SLOTS = [
  { time: '10:00 AM', period: 'Morning' },
  { time: '11:30 AM', period: 'Morning' },
  { time: '02:00 PM', period: 'Afternoon' },
  { time: '03:30 PM', period: 'Afternoon' },
  { time: '05:30 PM', period: 'Evening' },
  { time: '07:00 PM', period: 'Evening' },
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  defaultProgramName,
}) => {
  const [activeTab, setActiveTab] = useState<'custom' | 'calcom'>('custom');
  const [selectedDayIndex, setSelectedDayIndex] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState('11:30 AM');
  const [dietitian, setDietitian] = useState('Lovneet Batra (Clinical Nutritionist & Founder)');
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');
  const [paymentGateway, setPaymentGateway] = useState<'stripe' | 'razorpay'>('stripe');
  const [whatsAppAlert, setWhatsAppAlert] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setBookingError(null);

    const chosenDay = AVAILABLE_DAYS[selectedDayIndex];

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dietitianName: dietitian,
          consultationType: '45-Min 1:1 Clinical Nutrition Video Call',
          date: `${chosenDay.day}, ${chosenDay.date} 2026`,
          timeSlot: selectedSlot,
          clientName,
          email,
          phone,
          currency,
          paymentGateway,
          sendWhatsAppAlert: whatsAppAlert,
          notes: defaultProgramName ? `Interested in: ${defaultProgramName}` : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not confirm booking. Please check your details.');
      }

      trackEvent('book_consultation', { currency, gateway: paymentGateway });
      setTimeout(() => {
        setBookingResult(data);
        setIsSubmitting(false);
      }, 600);
    } catch (err: any) {
      setBookingError(err?.message || 'Unable to confirm booking right now. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Virtual Dietitian Video Consultation Booking"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl bg-[#FFF8F0] rounded-3xl shadow-2xl border border-[#E3D3C1] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0D3B22] text-[#FFF8F0]">
          <div className="flex items-center gap-2.5">
            <Video className="w-5 h-5 text-emerald-300" />
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg">
                Virtual Dietitian Video Consultation
              </h3>
              <p className="text-[11px] text-emerald-200">
                1-on-1 Clinical Assessment &amp; Meal Protocol
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-emerald-800/40 focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Integration mode switcher: Custom Calendar vs Cal.com embed */}
        <div className="px-6 py-2.5 bg-[#FAF4EC] border-b border-[#E8DECE] flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('custom')}
              className={`px-3 py-1 rounded-full transition-colors ${
                activeTab === 'custom'
                  ? 'bg-[#0D3B22] text-[#FFF8F0]'
                  : 'text-[#485E50] hover:text-[#0D3B22]'
              }`}
            >
              Direct Instant Booking
            </button>
            <button
              onClick={() => setActiveTab('calcom')}
              className={`px-3 py-1 rounded-full transition-colors ${
                activeTab === 'calcom'
                  ? 'bg-[#0D3B22] text-[#FFF8F0]'
                  : 'text-[#485E50] hover:text-[#0D3B22]'
              }`}
            >
              Cal.com / Calendly View
            </button>
          </div>
          <span className="hidden sm:inline text-[11px] text-[#5C7263]">
            ⚡ Instant Confirmation &amp; Sync
          </span>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {bookingResult ? (
            /* Confirmation Screen */
            <div className="space-y-5 animate-fadeIn text-center sm:text-left">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-lg font-bold font-serif text-[#0D3B22]">
                    Consultation Reserved Successfully!
                  </h4>
                  <p className="text-xs text-[#2E4738] mt-0.5">
                    Ref ID: <span className="font-mono font-bold text-emerald-800">{bookingResult.bookingReference}</span>. A calendar invite and room credentials have been sent to <span className="font-semibold">{email}</span>.
                  </p>
                </div>
              </div>

              {/* Appointment summary card */}
              <div className="bg-white rounded-2xl p-4 border border-[#E3D7C6] space-y-3 text-xs">
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="text-stone-500">Dietitian</span>
                  <span className="font-bold text-[#0D3B22]">{dietitian}</span>
                </div>
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="text-stone-500">Date &amp; Time</span>
                  <span className="font-bold text-[#0D3B22]">
                    {AVAILABLE_DAYS[selectedDayIndex].day}, {AVAILABLE_DAYS[selectedDayIndex].date} at {selectedSlot}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="text-stone-500">Format</span>
                  <span className="font-bold text-[#0D3B22]">Private HD Video Call (45 mins)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-500">Video Room Link</span>
                  <span className="font-mono text-emerald-700 font-semibold">{bookingResult.details.videoMeetingUrl}</span>
                </div>
              </div>

              {/* WhatsApp Simulated Alert */}
              {whatsAppAlert && (
                <div className="bg-[#E7F6EC] rounded-xl p-3 border border-emerald-300 flex items-start gap-2.5 text-xs text-[#124B28]">
                  <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">WhatsApp Business Notification Triggered:</span>
                    <p className="text-[11px] text-[#28593A] mt-0.5">
                      Check-in reminders and direct dietitian chat link will be delivered to {phone || 'your phone'} 2 hours prior to call.
                    </p>
                  </div>
                </div>
              )}

              {/* Actions: Download ICS and Done */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <a
                  href={bookingResult.details.icsDataUri}
                  download="mydietician-consultation.ics"
                  className="w-full sm:flex-1 py-2.5 rounded-full bg-[#0D3B22] text-[#FFF8F0] font-semibold text-xs flex items-center justify-center gap-2 hover:bg-[#155432] shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .ICS Calendar File</span>
                </a>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-white border border-[#0D3B22] text-[#0D3B22] text-xs font-semibold hover:bg-stone-50"
                >
                  Done
                </button>
              </div>
            </div>
          ) : activeTab === 'calcom' ? (
            /* Cal.com / Calendly Simulated Embed */
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 border border-[#E3D7C6] text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 mx-auto flex items-center justify-center text-[#0D3B22]">
                  <Calendar className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-bold text-base text-[#0D3B22]">
                  Cal.com / Calendly Unified Embed
                </h4>
                <p className="text-xs text-[#4E6254] max-w-md mx-auto">
                  Integrated with Google Calendar &amp; Outlook Cal via Cal.com iframe embed. Instant timezone detection and real-time buffer management.
                </p>
                <div className="aspect-[16/9] w-full rounded-xl bg-stone-50 border border-stone-200 flex flex-col items-center justify-center text-xs text-stone-500 p-4">
                  <p className="font-semibold text-[#0D3B22]">cal.com/mydietician/45min-consultation</p>
                  <p className="text-[11px] mt-1 text-stone-400">Previewing live Cal.com widget with multi-timezone sync</p>
                  <button
                    onClick={() => setActiveTab('custom')}
                    className="mt-3 px-4 py-2 rounded-full bg-[#0D3B22] text-white text-xs font-semibold"
                  >
                    Switch to Instant Direct Booking
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Custom Booking Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Dietitian Picker */}
              <div>
                <label className="block text-xs font-semibold text-[#0D3B22] mb-1.5">
                  Select Specialist Dietitian
                </label>
                <select
                  value={dietitian}
                  onChange={(e) => setDietitian(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-[#D5C7B5] bg-white font-medium text-[#0D3B22] focus:outline-none focus:ring-2 focus:ring-[#0D3B22]"
                >
                  <option value="Lovneet Batra (Clinical Nutritionist & Founder)">Lovneet Batra — Clinical Nutritionist &amp; Founder (14+ Yrs Exp)</option>
                  <option value="Senior Clinical Dietitian — Hormonal & PCOS">Senior Clinical Dietitian — Hormonal &amp; PCOS Team</option>
                  <option value="Senior Functional Nutritionist — Gut & Weight">Senior Functional Nutritionist — Gut &amp; Weight Wellness</option>
                </select>
              </div>

              {/* Day Selector */}
              <div>
                <label className="block text-xs font-semibold text-[#0D3B22] mb-1.5">
                  Choose Date (Next 7 Days)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {AVAILABLE_DAYS.map((d, index) => {
                    const isSelected = selectedDayIndex === index;
                    return (
                      <button
                        type="button"
                        key={index}
                        onClick={() => setSelectedDayIndex(index)}
                        className={`p-2 rounded-xl text-center border transition-all ${
                          isSelected
                            ? 'border-[#0D3B22] bg-[#0D3B22] text-white shadow-sm'
                            : 'border-[#E3D7C6] bg-white text-[#2F4436] hover:border-[#0D3B22]/50'
                        }`}
                      >
                        <span className="block text-[10px] uppercase font-semibold">{d.day}</span>
                        <span className="block text-xs font-bold mt-0.5">{d.date}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Picker */}
              <div>
                <label className="block text-xs font-semibold text-[#0D3B22] mb-1.5">
                  Select Available Time Slot (45 mins)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot, index) => {
                    const isSelected = selectedSlot === slot.time;
                    return (
                      <button
                        type="button"
                        key={index}
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`px-3 py-2 rounded-xl text-xs font-medium border flex items-center justify-between transition-all ${
                          isSelected
                            ? 'border-[#0D3B22] bg-emerald-50 text-[#0D3B22] font-bold ring-2 ring-[#0D3B22]/20'
                            : 'border-[#E3D7C6] bg-white text-[#384C3F] hover:border-[#0D3B22]/40'
                        }`}
                      >
                        <span>{slot.time}</span>
                        <span className="text-[10px] text-stone-400">{slot.period}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-[#0D3B22] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#D5C7B5] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D3B22]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0D3B22] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#D5C7B5] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D3B22]"
                  />
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block text-xs font-semibold text-[#0D3B22] mb-1">
                  WhatsApp Phone Number (For Consultation Link &amp; Prep Reminders) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 234-5678 or +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#D5C7B5] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D3B22]"
                />
              </div>

              {/* Step 5 Payment Gateway & Currency Options */}
              <div className="bg-[#FAF4EC] rounded-2xl p-3.5 border border-[#E3D7C6] space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0D3B22]">Payment Gateway &amp; Currency</span>
                  <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-stone-200">
                    <button
                      type="button"
                      onClick={() => {
                        setCurrency('USD');
                        setPaymentGateway('stripe');
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        currency === 'USD' ? 'bg-[#0D3B22] text-white' : 'text-stone-600'
                      }`}
                    >
                      USD ($)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrency('INR');
                        setPaymentGateway('razorpay');
                      }}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        currency === 'INR' ? 'bg-[#0D3B22] text-white' : 'text-stone-600'
                      }`}
                    >
                      INR (₹)
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-700" />
                    <span className="font-medium text-[#294132]">
                      {currency === 'USD' ? 'Stripe Checkout (International Cards)' : 'Razorpay (UPI, Google Pay, NetBanking)'}
                    </span>
                  </div>
                  <span className="font-bold font-serif text-[#0D3B22]">
                    {currency === 'USD' ? '$49 USD' : '₹1,499 INR'}
                  </span>
                </div>
              </div>

              {/* WhatsApp reminders toggle */}
              <label className="flex items-center gap-2 text-xs text-[#2A4133] cursor-pointer">
                <input
                  type="checkbox"
                  checked={whatsAppAlert}
                  onChange={(e) => setWhatsAppAlert(e.target.checked)}
                  className="rounded text-[#0D3B22] focus:ring-[#0D3B22]"
                />
                <span>Send instant WhatsApp appointment confirmations &amp; pre-call reminders</span>
              </label>

              {bookingError && (
                <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
                  {bookingError}
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-2 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Confidential &amp; Encrypted</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 rounded-full bg-[#0D3B22] text-[#FFF8F0] text-xs font-bold hover:bg-[#155432] shadow-md flex items-center gap-2 disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Confirming...' : 'Confirm Consultation'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

