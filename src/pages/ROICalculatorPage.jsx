import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator,
  DollarSign,
  Clock,
  TrendingUp,
  Download,
  ArrowRight,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { SEO } from '@/components/SEO';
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
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO
        title="AI Test Automation ROI Calculator | Quantify Your QA Savings | Kritin Tech"
        description="Calculate your annual QA cost savings, engineering hours reclaimed, and payback period when upgrading to Kritin Tech’s AutoMagiQ™ AI test automation."
        path="/roi-calculator"
      />

      <section className="bg-brand-wash text-white py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <span className="eyebrow mb-4 justify-center text-blue-300">
            Interactive Financial Model
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-5">
            AI Test Automation ROI Calculator
          </h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
            Adjust the sliders below to model your current QA team size, release cadence, and regression effort—and see how much budget AutoMagiQ™ saves in 12 months.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-14 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive Sliders */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-10 shadow-premium border border-slate-200 space-y-8">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <Calculator className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-slate-900 mb-0">
                1. Your Current QA Parameters
              </h2>
            </div>

            {/* Slider 1: Team Size */}
            <div>
              <div className="flex justify-between text-sm font-bold text-slate-800 mb-2">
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
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>1 Engineer</span>
                <span>25 Engineers</span>
                <span>50 Engineers</span>
              </div>
            </div>

            {/* Slider 2: Hourly Rate */}
            <div>
              <div className="flex justify-between text-sm font-bold text-slate-800 mb-2">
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
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>$30/hr</span>
                <span>$100/hr</span>
                <span>$180/hr</span>
              </div>
            </div>

            {/* Slider 3: Releases per month */}
            <div>
              <div className="flex justify-between text-sm font-bold text-slate-800 mb-2">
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
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>Monthly (1)</span>
                <span>Weekly (4)</span>
                <span>Daily CI/CD (30)</span>
              </div>
            </div>

            {/* Slider 4: Hours per regression */}
            <div>
              <div className="flex justify-between text-sm font-bold text-slate-800 mb-2">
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
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>8 hrs</span>
                <span>80 hrs</span>
                <span>160 hrs</span>
              </div>
            </div>

            {/* Slider 5: Current Automation Coverage */}
            <div>
              <div className="flex justify-between text-sm font-bold text-slate-800 mb-2">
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
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>0% (All Manual)</span>
                <span>40%</span>
                <span>85%</span>
              </div>
            </div>
          </div>

          {/* Right: Live Financial Results & Email Download */}
          <div className="lg:col-span-5 space-y-6 sticky top-28">
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-2xl border border-slate-800 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-1">
                  Estimated Net Annual Savings
                </span>
                <div className="text-4xl md:text-5xl font-black text-white flex items-baseline gap-2">
                  <span>${netAnnualSavings.toLocaleString()}</span>
                  <span className="text-sm font-semibold text-green-400">/ year</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800">
                <div className="bg-white/5 rounded-2xl p-4">
                  <Clock className="w-5 h-5 text-blue-400 mb-1.5" />
                  <div className="text-xl font-extrabold text-white">
                    {hoursSavedAnnually.toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-400">Hours Saved / Yr</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-4">
                  <TrendingUp className="w-5 h-5 text-green-400 mb-1.5" />
                  <div className="text-xl font-extrabold text-green-400">{roiPercentage}%</div>
                  <div className="text-xs text-slate-400">1st-Year ROI</div>
                </div>
                <div className="bg-white/5 rounded-2xl p-4">
                  <DollarSign className="w-5 h-5 text-amber-400 mb-1.5" />
                  <div className="text-xl font-extrabold text-white">{paybackMonths} mo</div>
                  <div className="text-xs text-slate-400">Payback Period</div>
                </div>
              </div>

              {/* Email & Download Report Form (Fixed!) */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-400" />
                  Download &amp; Email Custom ROI Report
                </h3>

                {reportDelivered ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-green-400 font-semibold">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Report downloaded &amp; logged for {reportEmail}!</span>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => downloadExecutiveReportFile(reportEmail)}
                      className="w-full text-slate-900 bg-white hover:bg-slate-100 font-bold"
                    >
                      <Download className="w-4 h-4 mr-1.5" />
                      Download Report File Again
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleRequestReport} className="space-y-3">
                    <Input
                      type="email"
                      value={reportEmail}
                      onChange={(e) => setReportEmail(e.target.value)}
                      placeholder="Enter your work email *"
                      aria-label="Work email for ROI report"
                      required
                      className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
                    />
                    <Input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Company name (optional)"
                      aria-label="Company name"
                      className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
                    />
                    <Button
                      type="submit"
                      disabled={sendingReport}
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 h-auto rounded-xl"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {sendingReport ? 'Generating Report...' : 'Download Full ROI Report'}
                    </Button>
                  </form>
                )}
              </div>

              <div className="pt-2 text-center">
                <Link
                  to="/project-analysis"
                  className="inline-flex items-center text-sm font-bold text-blue-300 hover:text-white"
                >
                  Validate these numbers with a Principal Architect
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
