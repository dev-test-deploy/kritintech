import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { SEO } from '@/components/SEO';
import { emailService } from '@/services/emailService';
import { sanitizeInput, validateEmail, validatePhone, checkRateLimit } from '@/utils/security';

const SERVICE_OPTIONS = [
  'Test Automation (AutoMagiQ™)',
  'Agentic AI Solutions & Workflows',
  'Agentic AI Safety & RAG Testing (AgentGuard™)',
  'AI Integration Services',
  'OTT & Smart TV Testing (StreamAssure™)',
  'Mobile App Testing (iOS & Android)',
  'Device & IoT Firmware Testing',
  'AI & Application Security Testing',
  'Performance & Load Testing (PerfScale™)',
  'Accessibility Testing (WCAG 2.2 / ADA)',
  'Cloud Resilience Testing',
];

const PLATFORM_OPTIONS = [
  'Web Application / SaaS',
  'iOS & Android Mobile',
  'Smart TVs / OTT / Consoles',
  'AI Agents / LLM / RAG Pipelines',
  'REST / GraphQL / gRPC APIs',
  'Cloud Microservices (AWS / GCP / Azure)',
  'IoT / Embedded Hardware',
];

const ENGAGEMENT_OPTIONS = [
  'Dedicated QE / AI Squad',
  'Project-Based / Fixed-Scope Audit',
  'Managed QA Center of Excellence (CoE)',
  'AI Outcome-Based Transformation',
  'Not Sure — Recommend Best Fit',
];

const BUDGET_RANGES = [
  'Under $10,000 (Pilot / Audit)',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000 – $100,000+',
  'Need Architect Estimate',
];

export function ProjectAnalysisPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    services: [],
    platforms: [],
    timeline: '',
    engagement: '',
    budget: '',
    details: '',
  });

  const validateCurrentStep = (currentStep) => {
    const nextErrors = {};
    if (currentStep === 1) {
      if (!formData.name.trim()) nextErrors.name = 'Full name is required.';
      if (!validateEmail(formData.email)) nextErrors.email = 'Valid work email is required.';
      if (!formData.phone.trim() || !validatePhone(formData.phone)) {
        nextErrors.phone = 'Valid phone number is required.';
      }
      if (!formData.company.trim()) nextErrors.company = 'Company name is required.';
    } else if (currentStep === 2) {
      if (formData.services.length === 0) {
        nextErrors.services = 'Please select at least one QA or AI service.';
      }
    } else if (currentStep === 3) {
      if (!formData.timeline) nextErrors.timeline = 'Please select a target timeline.';
      if (!formData.engagement) nextErrors.engagement = 'Please select an engagement preference.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const toggleMultiSelect = (field, item) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter((x) => x !== item)
        : [...prev[field], item],
    }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateCurrentStep(step)) return;

    setIsSubmitting(true);
    try {
      checkRateLimit('quote_wizard', 3, 60000);

      const cleanPayload = {
        ...formData,
        name: sanitizeInput(formData.name.trim()),
        email: sanitizeInput(formData.email.trim()),
        phone: sanitizeInput(formData.phone.trim()),
        company: sanitizeInput(formData.company.trim()),
        details: sanitizeInput(formData.details.trim()),
      };

      const adminResult = await emailService.sendAdminQuoteNotification({
        ...cleanPayload,
        sendAutoReply: true,
      });
      const refId = adminResult.referenceId || 'KT-QE-2026';

      try {
        sessionStorage.setItem('kritin_last_ref_id', refId);
      } catch {
        // Ignore storage errors
      }

      navigate('/project-analysis-success', { state: { referenceId: refId } });
    } catch (err) {
      toast({
        title: 'Submission Error',
        description: err.message || 'Failed to submit assessment. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-alabaster py-14 px-6">
      <SEO
        title="Start Free Quality Engineering & Agentic AI Assessment | Kritin Tech"
        description="Complete our 4-step Project Analysis Wizard to receive a custom Quality Engineering, Test Automation, or Agentic AI architecture proposal and ROI estimate."
        path="/project-analysis"
      />

      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-sky-400 mb-3">
            Detailed Technical Scoping
          </p>
          <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-950 dark:text-white mb-3">
            Start your free QE &amp; AI assessment
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Complete 4 quick steps so our principal architects can prepare a tailored roadmap and estimate.
          </p>
        </div>

        {/* Step Indicator Bar (Using restored .step-indicator classes) */}
        <div className="mb-10 flex justify-between items-center relative max-w-xl mx-auto">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 dark:bg-white/10 -z-0" />
          {[
            { num: 1, label: 'Contact' },
            { num: 2, label: 'Services' },
            { num: 3, label: 'Scope' },
            { num: 4, label: 'Review' },
          ].map((item) => (
            <div key={item.num} className="relative z-10 flex flex-col items-center gap-1.5">
              <div
                className={`step-indicator ${
                  step === item.num ? 'active' : step > item.num ? 'completed' : 'inactive'
                }`}
              >
                {step > item.num ? <Check className="w-5 h-5" /> : item.num}
              </div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-[#11141B] rounded-[4px] p-8 md:p-12 border border-slate-200 dark:border-white/10">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-[#111317] dark:text-white">Step 1: Contact Information</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="wiz-name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="wiz-name" autoComplete="name"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={errors.name ? 'input-error' : ''}
                    />
                    {errors.name && (
                      <span className="error-message">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="wiz-email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Work Email <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="wiz-email" autoComplete="email"
                      type="email"
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && (
                      <span className="error-message">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="wiz-phone" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="wiz-phone" autoComplete="tel"
                      type="tel"
                      placeholder="+1 (925) 968-5244"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={errors.phone ? 'input-error' : ''}
                    />
                    {errors.phone && (
                      <span className="error-message">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="wiz-company" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id="wiz-company" autoComplete="organization"
                      placeholder="Acme Enterprise Inc."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={errors.company ? 'input-error' : ''}
                    />
                    {errors.company && (
                      <span className="error-message">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.company}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-[#111317] dark:text-white mb-1">
                    Step 2: Select QA &amp; Agentic AI Services
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Select all capabilities relevant to your project.</p>
                </div>

                {errors.services && (
                  <div className="error-message">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.services}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-3">
                  {SERVICE_OPTIONS.map((srv) => {
                    const selected = formData.services.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleMultiSelect('services', srv)}
                        className={`text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between gap-2 ${
                          selected
                            ? 'border-primary bg-primary/5 font-bold text-[#111317] dark:text-white'
                            : 'border-slate-200 dark:border-white/10 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="text-sm">{srv}</span>
                        {selected && <Check className="w-4 h-4 text-primary shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4">
                  <h3 className="font-bold text-[#111317] dark:text-white mb-3 text-base">
                    Target Application Platforms (Optional)
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {PLATFORM_OPTIONS.map((plat) => {
                      const selected = formData.platforms.includes(plat);
                      return (
                        <button
                          key={plat}
                          type="button"
                          onClick={() => toggleMultiSelect('platforms', plat)}
                          className={`px-4 py-2 rounded-[4px] border text-xs font-semibold transition-colors ${
                            selected
                              ? 'bg-[#111317] text-white border-[#111317] dark:bg-white dark:text-[#0A0C10] dark:border-white'
                              : 'bg-white dark:bg-white dark:bg-[#0A0C10]/5 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-white/15 hover:border-slate-400'
                          }`}
                        >
                          {plat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-[#111317] dark:text-white">Step 3: Project Scope &amp; Timeline</h2>

                <div>
                  <label htmlFor="wiz-timeline" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Target Kickoff Timeline <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="wiz-timeline"
                    className={`w-full h-11 rounded-md border border-input px-3 bg-white dark:bg-[#0A0C10] text-sm ${
                      errors.timeline ? 'input-error' : ''
                    }`}
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  >
                    <option value="">Select Timeline...</option>
                    <option value="Immediate (Within 2 Weeks)">Immediate (Within 2 Weeks)</option>
                    <option value="1 – 3 Months">1 – 3 Months</option>
                    <option value="3 – 6 Months">3 – 6 Months</option>
                    <option value="Exploratory / Planning">Exploratory / Planning</option>
                  </select>
                  {errors.timeline && <span className="error-message">{errors.timeline}</span>}
                </div>

                <div>
                  <span className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Preferred Engagement Model <span className="text-red-500">*</span>
                  </span>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {ENGAGEMENT_OPTIONS.map((eng) => (
                      <button
                        key={eng}
                        type="button"
                        onClick={() => setFormData({ ...formData, engagement: eng })}
                        className={`text-left p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                          formData.engagement === eng
                            ? 'border-primary bg-primary/5 font-bold text-[#111317] dark:text-white'
                            : 'border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {eng}
                      </button>
                    ))}
                  </div>
                  {errors.engagement && <span className="error-message">{errors.engagement}</span>}
                </div>

                <div>
                  <label htmlFor="wiz-budget" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Estimated Budget Range (Optional)
                  </label>
                  <select
                    id="wiz-budget"
                    className="w-full h-11 rounded-md border border-input px-3 bg-white dark:bg-[#0A0C10] text-sm"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option value="">Select Budget Range...</option>
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-[#111317] dark:text-white">Step 4: Final Details &amp; Review</h2>
                <div>
                  <label htmlFor="wiz-details" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Additional Technical Context or Pain Points
                  </label>
                  <textarea
                    id="wiz-details"
                    rows={4}
                    className="w-full rounded-xl border border-input p-3.5 text-sm"
                    placeholder="Share your current tech stack (e.g. React, Playwright, AWS, LangGraph), pain points, or compliance goals..."
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  />
                </div>

                <div className="bg-[#F6F6F4] dark:bg-white/5 p-6 rounded-[4px] border border-slate-200 dark:border-white/10 space-y-2 text-sm">
                  <h3 className="font-bold text-[#111317] dark:text-white mb-3 text-base">Assessment Summary</h3>
                  <p>
                    <strong className="text-slate-800 dark:text-slate-200">Contact:</strong> {formData.name} ({formData.email}) —{' '}
                    {formData.company}
                  </p>
                  <p>
                    <strong className="text-slate-800 dark:text-slate-200">Selected Services:</strong>{' '}
                    {formData.services.join(', ')}
                  </p>
                  {formData.platforms.length > 0 && (
                    <p>
                      <strong className="text-slate-800 dark:text-slate-200">Platforms:</strong>{' '}
                      {formData.platforms.join(', ')}
                    </p>
                  )}
                  <p>
                    <strong className="text-slate-800 dark:text-slate-200">Timeline &amp; Model:</strong> {formData.timeline} •{' '}
                    {formData.engagement}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between mt-10 pt-6 border-t border-slate-200 dark:border-white/10">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={handleBack} disabled={isSubmitting}>
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <Button
                type="button"
                onClick={handleNext}
                className="bg-primary text-primary-foreground border-0 px-7"
              >
                Next Step <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-green-600 hover:bg-green-700 text-white border-0 px-8 font-bold"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...
                  </>
                ) : (
                  'Submit Free Assessment'
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectAnalysisPage;
