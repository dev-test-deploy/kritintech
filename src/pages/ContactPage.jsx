import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { SEO, getSEOConfig } from '@/components/SEO';
import { useAnalytics } from '@/utils/analytics';
import {
  sanitizeInput,
  validateEmail,
  validatePhone,
  checkRateLimit,
  getCsrfToken,
} from '@/utils/security';
import { emailService } from '@/services/emailService';

const SERVICE_INTEREST_OPTIONS = [
  'Test Automation & AutoMagiQ™',
  'Agentic AI Solutions & Workflows',
  'AI Integration Services (OpenAI / Claude / Gemini)',
  'OTT & Smart TV Testing (StreamAssure™)',
  'Mobile & IoT Real-Device Testing',
  'AI & Application Security Testing (AgentGuard™)',
  'Performance & Cloud Load Testing (PerfScale™)',
  'Accessibility Testing (WCAG 2.2 / ADA)',
  'Dedicated QE Squad / Managed CoE',
];

export function ContactPage() {
  const seo = getSEOConfig('contact');
  const { toast } = useToast();
  const { trackEvent, trackConversion } = useAnalytics();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceInterest: SERVICE_INTEREST_OPTIONS[0],
    message: '',
    csrf_token: getCsrfToken(),
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }
    if (!validateEmail(formData.email)) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    if (formData.phone && !validatePhone(formData.phone)) {
      nextErrors.phone = 'Please enter a valid phone number (e.g., +1 925-968-5244).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share at least 10 characters about your project or inquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    trackEvent('form_submit_attempt', 'Contact', 'Main Contact Form');

    if (!validateForm()) {
      trackEvent('form_submit_error', 'Contact', 'Validation Failed');
      toast({
        title: 'Please Check Highlighted Fields',
        description: 'Some required fields need your attention before submitting.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      checkRateLimit('contact_form', 4, 60000);

      const cleanPayload = {
        name: sanitizeInput(formData.name.trim()),
        email: sanitizeInput(formData.email.trim()),
        phone: sanitizeInput(formData.phone.trim()),
        company: sanitizeInput(formData.company.trim()),
        serviceInterest: sanitizeInput(formData.serviceInterest),
        message: sanitizeInput(formData.message.trim()),
      };

      const res = await emailService.sendContactNotification(cleanPayload);

      trackConversion('contact_form_lead', {
        company: cleanPayload.company,
        service: cleanPayload.serviceInterest,
      });

      setSubmittedRef(res.referenceId || 'KT-CNT-2026');
      toast({
        title: 'Inquiry Received!',
        description: "Thank you for contacting Kritin Tech. An architect will respond within 24 hours.",
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        serviceInterest: SERVICE_INTEREST_OPTIONS[0],
        message: '',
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

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO {...seo} />

      <section className="relative bg-brand-wash text-white py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto text-center max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-5 justify-center text-blue-300"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white"
          >
            Contact Kritin Tech
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-xl text-slate-300 font-normal leading-relaxed"
          >
            Ready to accelerate your Quality Engineering or deploy autonomous Agentic AI workflows? Speak directly with our solutions architects.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-20 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-premium border border-border">
              <h2 className="text-2xl font-bold mb-6 text-slate-900">Direct Channels</h2>
              <address className="space-y-6 not-italic">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <Mail className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-0.5">Email Sales &amp; Desk</h3>
                    <a
                      href="mailto:sales@kritintech.com"
                      onClick={() => trackEvent('contact_click', 'Contact Page', 'Email')}
                      className="text-primary hover:underline font-medium text-sm"
                    >
                      sales@kritintech.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <Phone className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-0.5">Phone Support</h3>
                    <a
                      href="tel:+19259685244"
                      onClick={() => trackEvent('contact_click', 'Contact Page', 'Phone')}
                      className="text-slate-700 hover:text-primary font-medium text-sm"
                    >
                      +1 (925) 968-5244
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <MapPin className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-0.5">Global Headquarters</h3>
                    <p className="text-slate-600 text-sm">Silicon Valley, San Francisco Bay Area, CA</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <Clock className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-0.5">Response SLA</h3>
                    <p className="text-slate-600 text-sm">
                      Mon – Fri, 9am – 6pm PST (24/7 support for Managed CoE clients)
                    </p>
                  </div>
                </div>
              </address>
            </div>

            <div className="bg-brand-wash text-white p-8 rounded-2xl shadow-premium">
              <h3 className="text-xl font-bold text-white mb-2">Want a Structured Scope Estimate?</h3>
              <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                Use our 4-step Project Analysis Wizard to select your platforms, timeline, and budget range.
              </p>
              <Button asChild className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl">
                <Link to="/project-analysis">
                  Launch Project Wizard <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-2xl shadow-premium border border-border">
            <h2 className="text-3xl font-bold mb-3 text-slate-900">Send Us a Message</h2>
            <p className="text-slate-600 mb-8">
              Tell us about your application architecture, testing goals, or AI roadmap.
            </p>

            {submittedRef && (
              <div className="mb-8 bg-green-50 border border-green-200 rounded-2xl p-6 flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    Message Received (Reference: <span className="font-mono text-primary">{submittedRef}</span>)
                  </h3>
                  <p className="text-sm text-slate-600">
                    Our solutions engineering team has received your inquiry and will reply within one business day.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <input type="hidden" name="csrf_token" value={formData.csrf_token} />

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                    aria-invalid={Boolean(errors.name)}
                    className={errors.name ? 'input-error' : ''}
                    placeholder="Jane Doe"
                    disabled={isSubmitting}
                  />
                  {errors.name && (
                    <span className="error-message" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" />
                      {errors.name}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={120}
                    aria-invalid={Boolean(errors.email)}
                    className={errors.email ? 'input-error' : ''}
                    placeholder="jane@company.com"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <span className="error-message" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={25}
                    aria-invalid={Boolean(errors.phone)}
                    className={errors.phone ? 'input-error' : ''}
                    placeholder="+1 (555) 000-0000"
                    disabled={isSubmitting}
                  />
                  {errors.phone && (
                    <span className="error-message" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 mr-1" />
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-slate-700 mb-2">
                    Company Name
                  </label>
                  <Input
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    maxLength={100}
                    placeholder="Acme Enterprise Inc."
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="serviceInterest"
                  className="block text-sm font-semibold text-slate-700 mb-2"
                >
                  Primary Area of Interest
                </label>
                <select
                  id="serviceInterest"
                  name="serviceInterest"
                  value={formData.serviceInterest}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {SERVICE_INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                  How Can We Help? <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={2000}
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    errors.message ? 'input-error' : ''
                  }`}
                  placeholder="Share details about your application stack, target platforms, release timeline, or AI testing objectives..."
                  disabled={isSubmitting}
                />
                {errors.message && (
                  <span className="error-message" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 mr-1" />
                    {errors.message}
                  </span>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-6 h-auto border-0 rounded-xl shadow-premium-lg font-bold"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending Inquiry...
                  </>
                ) : (
                  <>
                    Send Message <Send className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
