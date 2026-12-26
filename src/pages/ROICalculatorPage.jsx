import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, DollarSign, Clock, TrendingUp, Download, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { emailService } from '@/services/emailService';
import { sanitizeInput, validateEmail } from '@/utils/security';

export function ROICalculatorPage() {
  const { toast } = useToast();

  // Calculator Inputs
  const [teamSize, setTeamSize] = useState(6);
  const [hourlyRate, setHourlyRate] = useState(75);
  const [releasesPerMonth, setReleasesPerMonth] = useState(4);
  const [hoursPerRegression, setHoursPerRegression] = useState(40);
  const [currentAutomationPct, setCurrentAutomationPct] = useState(25);

  // Email Lead Capture State
  const [reportEmail, setReportEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [sendingReport, setSendingReport] = useState(false);
  const [reportDelivered, setReportDelivered] = useState(false);

  // Financial Calculations
  const annualReleases = releasesPerMonth * 12;
  const manualRatio = Math.max(0.1, (100 - currentAutomationPct) / 100);
  const annualManualHours = Math.round(
    teamSize * hoursPerRegression * annualReleases * manualRatio * 0.35
  );
  const currentAnnualCost = annualManualHours * hourlyRate;

  // With AutoMagiQ™ (70% reduction in manual execution & locator maintenance)
  const efficiencyFactor = 0.7;
  const hoursSavedAnnually = Math.round(annualManualHours * efficiencyFactor);
  const grossSavings = hoursSavedAnnually * hourlyRate;
  const platformInvestment = 17988; // $1,499/mo Professional tier benchmark
  const netAnnualSavings = Math.max(12000, grossSavings - platformInvestment);
  const roiPercentage = Math.round((netAnnualSavings / platformInvestment) * 100);
  const paybackMonths =
    grossSavings > 0
      ? Math.max(1.2, Number(((platformInvestment / grossSavings) * 12).toFixed(1)))
      : 12;

  const downloadExecutiveReportFile = (recipientEmail) => {
    const reportLines = [
      'KRITIN TECH — EXECUTIVE QA AUTOMATION ROI BENCHMARK REPORT',
      'Generated via https://kritintech.com/roi-calculator',
      '====================================================================',
      `Prepared For: ${companyName || recipientEmail || 'Enterprise Engineering Team'}`,
      `Date: ${new Date().toISOString().split('T')[0]}`,
      '',
      '1. INPUT PARAMETERS',
      '--------------------------------------------------------------------',
      `• QA / Engineering Team Size: ${teamSize} engineers`,
      `• Blended Fully-Burdened Hourly Rate: $${hourlyRate}/hr`,
      `• Release Frequency: ${releasesPerMonth} releases / month (${annualReleases} / year)`,
      `• Regression Effort per Release: ${hoursPerRegression} hours`,
      `• Current Automation Coverage: ${currentAutomationPct}%`,
      '',
      '2. PROJECTED 12-MONTH IMPACT WITH AUTOMAGIQ™ SELF-HEALING QA',
      '--------------------------------------------------------------------',
      `• Current Annual Regression Cost: $${currentAnnualCost.toLocaleString()}`,
      `• Engineering Hours Reclaimed Annually: ${hoursSavedAnnually.toLocaleString()} hours`,
      `• Estimated Net Annual Cost Savings: $${netAnnualSavings.toLocaleString()}`,
      `• Projected First-Year ROI: ${roiPercentage}%`,
      `• Estimated Payback Period: ${paybackMonths} months`,
      '',
      '3. RECOMMENDED NEXT STEPS',
      '--------------------------------------------------------------------',
      '• Schedule a 2-week AutoMagiQ™ Proof-of-Value pilot on your top 25 regression flows.',
      '• Book a free architecture review: https://kritintech.com/project-analysis',
      '• Contact Kritin Tech Solutions Desk: sales@kritintech.com | +1 (925) 968-5244',
    ];

    const blob = new Blob([reportLines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KritinTech-QA-Automation-ROI-Report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleRequestReport = async (e) => {
    e.preventDefault();
    const cleanEmail = sanitizeInput(reportEmail.trim());
    const cleanCompany = sanitizeInput(companyName.trim());

    if (!validateEmail(cleanEmail)) {
      toast({
        title: 'Valid Work Email Required',
        description: 'Please enter your email address to receive and download your custom ROI report.',
        variant: 'destructive',
      });
      return;
    }

    setSendingReport(true);
    try {
      await emailService.sendROICalculationReport(
        cleanEmail,
        {
          netAnnualSavings: `$${netAnnualSavings.toLocaleString()}`,
          hoursSavedAnnually,
          roiPercentage: `${roiPercentage}%`,
          paybackMonths: `${paybackMonths} months`,
        },
        {
          company: cleanCompany,
          teamSize,
          hourlyRate,
          releasesPerMonth,
          hoursPerRegression,
          currentAutomationPct,
        }
      );

      downloadExecutiveReportFile(cleanEmail);
      setReportDelivered(true);
      toast({
        title: 'Custom ROI Report Ready!',
        description: `Your executive summary has been downloaded and logged for ${cleanEmail}.`,
      });
    } finally {
      setSendingReport(false);
    }
  };

  return (
    <div className="min-h-screen bg-alabaster pb-20">
      <SEO
        title="AI Test Automation ROI Calculator | Quantify Your QA Savings | Kritin Tech"
        description="Calculate your annual QA cost savings, engineering hours reclaimed, and payback period when upgrading to Kritin Tech’s AutoMagiQ™ AI test automation."
        path="/roi-calculator"
      />

      <PageHero
        eyebrow="Interactive Financial Model"
        title="AI test automation ROI calculator"
        description="Adjust the sliders below to model your QA team size, release cadence, and regression effort—and estimate 12-month automation savings."
      />

      <div className="container mx-auto px-6 py-14 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive Sliders */}
          <div className="lg:col-span-7 bg-white dark:bg-[#0A0C10] rounded-[4px] p-8 md:p-10 border border-slate-200 dark:border-white/10 space-y-8">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
              <Calculator className="w-5 h-5 text-blue-700 dark:text-sky-400" />
              <h2 className="text-2xl font-display font-semibold text-[#111317] dark:text-white mb-0">
                1. Your current QA parameters
              </h2>
            </div>

            {/* Slider 1: Team Size */}
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                <label htmlFor="slider-team">QA / Testing Team Size</label>
                <span className="text-primary">{teamSize} Engineers</span>
              </div>
              <input
                id="slider-team"
                type="range"
                min={1}
                max={50}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                <span>1 Engineer</span>
                <span>25 Engineers</span>
                <span>50 Engineers</span>
              </div>
            </div>

            {/* Slider 2: Hourly Rate */}
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                <label htmlFor="slider-rate">Blended Hourly Engineering Cost (USD)</label>
                <span className="text-primary">${hourlyRate} / hr</span>
              </div>
              <input
                id="slider-rate"
                type="range"
                min={30}
                max={180}
                step={5}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                <span>$30/hr</span>
                <span>$100/hr</span>
                <span>$180/hr</span>
              </div>
            </div>

            {/* Slider 3: Releases per month */}
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                <label htmlFor="slider-releases">Production Releases per Month</label>
                <span className="text-primary">{releasesPerMonth} / month</span>
              </div>
              <input
                id="slider-releases"
                type="range"
                min={1}
                max={30}
                value={releasesPerMonth}
                onChange={(e) => setReleasesPerMonth(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                <span>Monthly (1)</span>
                <span>Weekly (4)</span>
                <span>Daily CI/CD (30)</span>
              </div>
            </div>

            {/* Slider 4: Hours per regression */}
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                <label htmlFor="slider-hours">Regression Testing Hours per Release</label>
                <span className="text-primary">{hoursPerRegression} hrs</span>
              </div>
              <input
                id="slider-hours"
                type="range"
                min={8}
                max={160}
                step={4}
                value={hoursPerRegression}
                onChange={(e) => setHoursPerRegression(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                <span>8 hrs</span>
                <span>80 hrs</span>
                <span>160 hrs</span>
              </div>
            </div>

            {/* Slider 5: Current Automation Coverage */}
            <div>
              <div className="flex justify-between text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                <label htmlFor="slider-coverage">Current Test Automation Coverage (%)</label>
                <span className="text-primary">{currentAutomationPct}%</span>
              </div>
              <input
                id="slider-coverage"
                type="range"
                min={0}
                max={85}
                step={5}
                value={currentAutomationPct}
                onChange={(e) => setCurrentAutomationPct(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                <span>0% (All Manual)</span>
                <span>40%</span>
                <span>85%</span>
              </div>
            </div>
          </div>

          {/* Right: Live Financial Results & Email Download */}
          <div className="lg:col-span-5 space-y-6 sticky top-28">
            <div className="bg-white dark:bg-[#11141B] text-[#111317] dark:text-white rounded-[4px] p-8 border-2 border-[#111317] dark:border-white space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-blue-700 dark:text-sky-400 block mb-1">
                  / Estimated Net Annual Savings
                </span>
                <motion.div
                  key={netAnnualSavings}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.18 }}
                  className="text-4xl md:text-5xl font-display font-semibold text-[#111317] dark:text-white flex items-baseline gap-2 tabular-nums"
                >
                  <span>${netAnnualSavings.toLocaleString()}</span>
                  <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">/ year</span>
                </motion.div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="bg-[#F6F6F4] dark:bg-white/5 rounded-[4px] p-4 border border-slate-200 dark:border-white/10">
                  <Clock className="w-4 h-4 text-blue-700 dark:text-sky-400 mb-1.5" />
                  <div className="text-xl font-display font-semibold text-[#111317] dark:text-white tabular-nums">
                    {hoursSavedAnnually.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Hours / Yr</div>
                </div>
                <div className="bg-[#F6F6F4] dark:bg-white/5 rounded-[4px] p-4 border border-slate-200 dark:border-white/10">
                  <TrendingUp className="w-4 h-4 text-emerald-700 dark:text-emerald-400 mb-1.5" />
                  <div className="text-xl font-display font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">{roiPercentage}%</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">1st-Yr ROI</div>
                </div>
                <div className="bg-[#F6F6F4] dark:bg-white/5 rounded-[4px] p-4 border border-slate-200 dark:border-white/10">
                  <DollarSign className="w-4 h-4 text-slate-700 dark:text-slate-300 mb-1.5" />
                  <div className="text-xl font-display font-semibold text-[#111317] dark:text-white tabular-nums">{paybackMonths} mo</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Payback</div>
                </div>
              </div>

              {/* Email & Download Report Form */}
              <div className="bg-[#F6F6F4] dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-[4px] p-5 space-y-4">
                <h3 className="text-base font-display font-semibold text-[#111317] dark:text-white flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-700 dark:text-sky-400" />
                  Download &amp; Email Custom ROI Report
                </h3>

                {reportDelivered ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Report downloaded &amp; logged for {reportEmail}!</span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => downloadExecutiveReportFile(reportEmail)}
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-1.5" />
                      Download Report File Again
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleRequestReport} className="space-y-3">
                    <Input
                      id="roi-email"
                      name="roiEmail"
                      type="email"
                      autoComplete="email"
                      value={reportEmail}
                      onChange={(e) => setReportEmail(e.target.value)}
                      placeholder="Enter your work email *"
                      aria-label="Work email for ROI report"
                      required
                      className="rounded-[4px] bg-white dark:bg-white/5 border-slate-300 dark:border-white/15 text-[#111317] dark:text-white placeholder:text-slate-400"
                    />
                    <Input
                      id="roi-company"
                      name="roiCompany"
                      type="text"
                      autoComplete="organization"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Company name (optional)"
                      aria-label="Company name"
                      className="rounded-[4px] bg-white dark:bg-white/5 border-slate-300 dark:border-white/15 text-[#111317] dark:text-white placeholder:text-slate-400"
                    />
                    <Button
                      type="submit"
                      disabled={sendingReport}
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {sendingReport ? 'Generating Report...' : 'Download Full ROI Report'}
                    </Button>
                  </form>
                )}
              </div>

              <div className="pt-2 text-center">
                <Link
                  to="/contact#book"
                  className="inline-flex items-center text-sm font-medium text-[#111317] dark:text-white underline underline-offset-4 decoration-slate-400"
                >
                  Validate these numbers with an engineer
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ROICalculatorPage;
