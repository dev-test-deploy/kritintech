import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  Calendar,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { SEO, getSEOConfig } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { useAnalytics } from '@/utils/analytics';
import { sanitizeInput, validateEmail, checkRateLimit, getCsrfToken } from '@/utils/security';
import { emailService } from '@/services/emailService';

const PRACTICE_OPTIONS = [
  'AI Assurance & Governance',
  'Harness Engineering & Evals',
  'Context Engineering & RAG',
  'Ontology Creation & Knowledge Graphs',
  'Agentic AI Testing',
  'Test Automation (AutoMagiQ™)',
  'OTT & Real-Device Testing (StreamAssure™)',
  'Security, Performance & WCAG',
  'Dedicated QE / AI Pod',
];

const DAY_WINDOWS = ['Next Available', 'This Week', 'Next Week'];
const TIME_SLOTS = ['9:30 AM PT', '11:00 AM PT', '1:30 PM PT', '3:00 PM PT', '4:30 PM PT'];

export function ContactPage() {
  const seo = getSEOConfig('contact');
  const { toast } = useToast();
  const { trackEvent, trackConversion } = useAnalytics();

  const bookingUrl = import.meta.env.VITE_BOOKING_URL || '';

  // Unified 3-field Project Brief form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    company: '',
    serviceInterest: PRACTICE_OPTIONS[0],
    csrf_token: getCsrfToken(),
  });
  const [showOptional, setShowOptional] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  // 30-Min Architecture Call Scheduler
  const [selectedDay, setSelectedDay] = useState(DAY_WINDOWS[0]);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[1]);
  const [callName, setCallName] = useState('');
  const [callEmail, setCallEmail] = useState('');
  const [bookingBusy, setBookingBusy] = useState(false);
  const [bookedRef, setBookedRef] = useState(null);

  const handleSubmitBrief = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (formData.name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    if (!validateEmail(formData.email)) nextErrors.email = 'Please enter a valid work email.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Share at least a short sentence about what you need.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      checkRateLimit('contact_form', 4, 60000);
      const cleanPayload = {
        name: sanitizeInput(formData.name.trim()),
        email: sanitizeInput(formData.email.trim()),
        phone: '',
        company: sanitizeInput(formData.company.trim()),
        serviceInterest: sanitizeInput(formData.serviceInterest),
        message: sanitizeInput(formData.message.trim()),
      };
      const res = await emailService.sendContactNotification({
        ...cleanPayload,
        sendAutoReply: true,
      });
      trackConversion('contact_form_lead', { service: cleanPayload.serviceInterest });
      setSubmittedRef(res.referenceId || 'KT-CNT-2026');
      toast({
        title: 'Brief Received',
        description: 'A principal architect will reply within 1 business day.',
      });
      setFormData({
        name: '',
        email: '',
        message: '',
        company: '',
        serviceInterest: PRACTICE_OPTIONS[0],
        csrf_token: getCsrfToken(),
      });
    } catch (err) {
      toast({
        title: 'Submission Error',
        description: err.message || 'Unable to submit right now. Please email sales@kritintech.com.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBookCall = async (e) => {
    e.preventDefault();
    if (!validateEmail(callEmail) || callName.trim().length < 2) {
      toast({
        title: 'Enter Name & Work Email',
        description: 'Please provide your name and valid work email to request this slot.',
        variant: 'destructive',
      });
      return;
    }

    setBookingBusy(true);
    try {
      checkRateLimit('call_booking', 4, 60000);
      const res = await emailService.sendContactNotification({
        name: sanitizeInput(callName.trim()),
        email: sanitizeInput(callEmail.trim()),
        phone: '',
        company: '',
        serviceInterest: `30-Min Architecture Call (${selectedDay}, ${selectedSlot})`,
        message: `[30-Min Call Request]\nPreferred window: ${selectedDay}\nPreferred time: ${selectedSlot} (Pacific Time)\nCalendar invite (.ics) attached for ${callEmail.trim()}.`,
        callBooking: {
          selectedDay,
          selectedSlot,
          timezone: 'America/Los_Angeles',
        },
        sendAutoReply: true,
      });
      trackEvent('cta_click', 'Contact', '30-Min Call Requested');
      setBookedRef(res.referenceId || 'KT-CALL-2026');
      setCallName('');
      setCallEmail('');
      toast({
        title: 'Call Request Sent',
        description: `We’ll send a calendar invite for ${selectedDay} around ${selectedSlot}.`,
      });
    } catch (err) {
      toast({
        title: 'Booking Error',
        description: err.message || 'Please email sales@kritintech.com to schedule.',
        variant: 'destructive',
      });
    } finally {
      setBookingBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <SEO {...seo} />

      <PageHero
        eyebrow="One Clear Path to Talk to Our Architects"
        title="Start a conversation with Kritin Tech"
        description="Send a quick 3-field project brief or request a 30-minute scoping call. No sales scripts—you speak directly with principal AI and Quality Engineering leads."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Streamlined 3-Field Form */}
            <div className="lg:col-span-7 bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-white/10 p-7 sm:p-10">
              <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-2">
                  Option 01 • Fast Brief
                </p>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-950 dark:text-white mb-2">
                  Tell us what you need help with
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Three fields is all it takes. Prefer a deeper technical scoping wizard?{' '}
                  <Link to="/project-analysis" className="text-blue-600 dark:text-sky-400 font-semibold hover:underline">
                    Open full assessment →
                  </Link>
                </p>
              </div>

              {submittedRef ? (
                <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-400/25 p-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-display font-bold text-slate-950 dark:text-white text-lg mb-0">
                        Project brief received
                      </h3>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        Ref: {submittedRef}
                      </p>
                    </div>
                  </div>
                  <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 border-t border-emerald-200/70 dark:border-emerald-400/20 pt-4">
                    <li><strong>1. Within 1 business day:</strong> A principal architect reviews your brief and responds directly.</li>
                    <li><strong>2. Scoping call (30 min):</strong> We align on architecture, timeline, risks, and target metrics.</li>
                    <li><strong>3. Written plan:</strong> You receive a practical roadmap, team shape, and clear estimate.</li>
                  </ol>
                  <Button type="button" variant="outline" onClick={() => setSubmittedRef(null)}>
                    Send another inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmitBrief} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                        Your Name *
                      </label>
                      <Input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((p) => ({ ...p, name: e.target.value }));
                          setErrors((p) => ({ ...p, name: null }));
                        }}
                        placeholder="Alex Rivera"
                        disabled={isSubmitting}
                        className="h-11 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/15"
                      />
                      {errors.name && (
                        <p className="error-message">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                        Work Email *
                      </label>
                      <Input
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((p) => ({ ...p, email: e.target.value }));
                          setErrors((p) => ({ ...p, email: null }));
                        }}
                        placeholder="alex@company.com"
                        disabled={isSubmitting}
                        className="h-11 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/15"
                      />
                      {errors.email && (
                        <p className="error-message">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                      What do you need help with? *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData((p) => ({ ...p, message: e.target.value }));
                        setErrors((p) => ({ ...p, message: null }));
                      }}
                      placeholder="Example: We are deploying a RAG agent in FinTech and need an eval harness, red-teaming, and CI/CD release gates before Q2."
                      disabled={isSubmitting}
                      className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {errors.message && (
                      <p className="error-message">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowOptional((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white min-h-[36px]"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${showOptional ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                      Add company or practice area (optional)
                    </button>
                  </div>

                  {showOptional && (
                    <div className="grid sm:grid-cols-2 gap-5 pt-1">
                      <div>
                        <label htmlFor="contact-company" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                          Company
                        </label>
                        <Input
                          id="contact-company"
                          value={formData.company}
                          onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                          placeholder="Company name"
                          className="h-11 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/15"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-practice" className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                          Primary Practice
                        </label>
                        <select
                          id="contact-practice"
                          value={formData.serviceInterest}
                          onChange={(e) => setFormData((p) => ({ ...p, serviceInterest: e.target.value }))}
                          className="w-full h-11 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-white"
                        >
                          {PRACTICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                        Sending Brief...
                      </>
                    ) : (
                      <>
                        Send Project Brief
                        <Send className="w-4 h-4 ml-2" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Right: 30-Min Call Scheduler (#book) + Direct Info */}
            <div id="book" className="lg:col-span-5 space-y-6 scroll-mt-28">
              <div className="bg-[#F5F5F7] dark:bg-[#161617] text-[#1D1D1F] dark:text-white rounded-2xl border border-slate-300 dark:border-white/15 p-7 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  Option 02 · 30-Min Call
                </p>
                <h2 className="text-2xl font-display font-semibold text-[#1D1D1F] dark:text-white mb-2">
                  Book a 30-min architecture call
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                  Pick a preferred window and we’ll send a calendar invite directly from a principal architect.
                </p>

                {bookingUrl ? (
                  <div className="space-y-4">
                    <Button asChild size="lg" className="w-full">
                      <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                        Open Live Calendar <ArrowRight className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </div>
                ) : bookedRef ? (
                  <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-400/30 p-5 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold text-sm">
                      <CheckCircle2 className="w-4 h-4" />
                      Call slot requested ({bookedRef})
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      We’ll email your calendar invite for {selectedDay} around {selectedSlot} shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBookedRef(null)}
                      className="text-xs font-semibold text-blue-700 dark:text-sky-300 hover:underline pt-1"
                    >
                      Pick another slot
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookCall} className="space-y-4">
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                        Window
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {DAY_WINDOWS.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => setSelectedDay(d)}
                            className={`px-3.5 py-2 rounded-full text-xs font-medium min-h-[36px] transition-colors border ${
                              selectedDay === d
                                ? 'bg-[#111317] text-white border-[#111317] dark:bg-white dark:text-[#0A0C10] dark:border-white'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 dark:bg-white/5 dark:text-slate-300 dark:border-white/15 dark:hover:bg-white/10'
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                        Preferred Time (PT)
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {TIME_SLOTS.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSelectedSlot(s)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium min-h-[36px] transition-colors border ${
                              selectedSlot === s
                                ? 'bg-blue-600 text-white border-blue-600'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 dark:bg-white/5 dark:text-slate-300 dark:border-white/15 dark:hover:bg-white/10'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 pt-1">
                      <Input
                        id="call-name"
                        name="callName"
                        autoComplete="name"
                        value={callName}
                        onChange={(e) => setCallName(e.target.value)}
                        placeholder="Your name"
                        aria-label="Your name for call"
                        required
                        className="h-11 rounded-xl bg-white dark:bg-white/5 border-slate-300 dark:border-white/15 text-[#1D1D1F] dark:text-white placeholder:text-slate-400"
                      />
                      <Input
                        id="call-email"
                        name="callEmail"
                        type="email"
                        autoComplete="email"
                        value={callEmail}
                        onChange={(e) => setCallEmail(e.target.value)}
                        placeholder="Work email"
                        aria-label="Work email for call"
                        required
                        className="h-11 rounded-xl bg-white dark:bg-white/5 border-slate-300 dark:border-white/15 text-[#1D1D1F] dark:text-white placeholder:text-slate-400"
                      />
                    </div>

                    <Button type="submit" disabled={bookingBusy} className="w-full">
                      {bookingBusy ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Calendar className="w-4 h-4 mr-2" />
                      )}
                      Request {selectedDay} · {selectedSlot}
                    </Button>
                  </form>
                )}
              </div>

              <div className="bg-white dark:bg-black rounded-2xl border border-slate-200 dark:border-white/10 p-7 space-y-4">
                <a
                  href="mailto:sales@kritintech.com"
                  className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 min-h-[40px]"
                >
                  <Mail className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>sales@kritintech.com</span>
                </a>
                <a
                  href="tel:+19259685244"
                  className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 min-h-[40px]"
                >
                  <Phone className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>+1 (925) 968-5244</span>
                </a>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <MapPin className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>Global HQ, Silicon Valley, CA</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <Clock className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" aria-hidden="true" />
                  <span>Architect response within 1 business day</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Want to quantify automation ROI first?"
        description="Model your current regression hours, team size, and release cadence before our call."
        primaryLabel="Open ROI Calculator"
        primaryTo="/roi-calculator"
        secondaryLabel="Explore All Services"
        secondaryTo="/services"
      />
    </div>
  );
}

export default ContactPage;
