import React, { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  Award,
  ArrowRight,
  RotateCcw,
  Printer,
  CheckSquare,
  Square,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { SEO } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { resourcesData } from '@/data/contentData';
import { emailService } from '@/services/emailService';
import { sanitizeInput, validateEmail } from '@/utils/security';

export function ResourcePage() {
  const { slug } = useParams();
  const { toast } = useToast();
  const resource = resourcesData.find((item) => item.slug === slug);

  // Interactive Quiz State (for qe-maturity-assessment)
  const [answers, setAnswers] = useState({});
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Interactive Checklist State (for ott-testing-checklist)
  const [checkedItems, setCheckedItems] = useState({});

  // Email delivery state
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  if (!resource) {
    return <Navigate to="/resources" replace />;
  }

  const isQuiz = resource.slug === 'qe-maturity-assessment' && Array.isArray(resource.questions);
  const isChecklist =
    resource.slug === 'ott-testing-checklist' && Array.isArray(resource.checklistCategories);

  // Compute Quiz Maturity Score
  const totalQuestions = isQuiz ? resource.questions.length : 0;
  const answeredCount = Object.keys(answers).length;
  const totalScore = Object.values(answers).reduce((sum, val) => sum + Number(val || 0), 0);

  const matchedLevel = isQuiz
    ? resource.maturityLevels.find(
        (lvl) => totalScore >= lvl.range[0] && totalScore <= lvl.range[1]
      ) || resource.maturityLevels[0]
    : null;

  const handleSelectOption = (questionId, score) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleCompleteQuiz = () => {
    if (answeredCount < totalQuestions) {
      toast({
        title: 'Please Answer All 5 Questions',
        description: `You have answered ${answeredCount} of ${totalQuestions} diagnostic questions.`,
        variant: 'destructive',
      });
      return;
    }
    setQuizCompleted(true);
  };

  const toggleChecklistItem = (key) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDownloadChecklistFile = () => {
    if (!isChecklist) return;
    const lines = [
      'KRITIN TECH — 25-POINT OTT STREAMING QA CHECKLIST',
      'https://kritintech.com/resources/ott-testing-checklist',
      '====================================================================',
      '',
    ];
    resource.checklistCategories.forEach((cat) => {
      lines.push(cat.category.toUpperCase());
      lines.push('--------------------------------------------------------------------');
      cat.items.forEach((item) => {
        const checked = checkedItems[item] ? '[x]' : '[ ]';
        lines.push(`${checked} ${item}`);
      });
      lines.push('');
    });
    lines.push('Need automated Smart TV & VMAF stream validation? Explore StreamAssure™ at https://kritintech.com/products/streamassure');

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KritinTech-OTT-Streaming-QA-Checklist.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSendReport = async (e) => {
    e.preventDefault();
    const cleanEmail = sanitizeInput(email.trim());
    const cleanCompany = sanitizeInput(company.trim());

    if (!validateEmail(cleanEmail)) {
      toast({
        title: 'Valid Email Required',
        description: 'Please enter a valid work email address.',
        variant: 'destructive',
      });
      return;
    }

    setIsSending(true);
    try {
      await emailService.sendResourceDownload(cleanEmail, resource.title, {
        company: cleanCompany,
        maturityLevel: matchedLevel ? matchedLevel.name : 'N/A',
        maturityScore: isQuiz ? `${totalScore}/25` : 'Checklist Download',
      });
      setEmailSent(true);
      if (isChecklist) {
        handleDownloadChecklistFile();
      }
      toast({
        title: isQuiz ? 'Maturity Report Sent!' : 'Checklist Downloaded & Sent!',
        description: `We have sent a copy to ${cleanEmail}.`,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-alabaster pb-20">
      <SEO
        title={`${resource.title} | Kritin Tech Resources`}
        description={resource.description}
        path={`/resources/${resource.slug}`}
      />

      <PageHero
        eyebrow={resource.badge || resource.type}
        title={resource.title}
        description={resource.description}
      />

      <div className="container mx-auto px-6 py-14 max-w-5xl">
        {/* INTERACTIVE QUIZ VIEW */}
        {isQuiz && (
          <div className="space-y-8">
            {!quizCompleted ? (
              <div className="bg-white dark:bg-[#0A0C10] rounded-[4px] border border-slate-200 dark:border-white/10 p-8 md:p-12">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200 dark:border-white/10">
                  <div>
                    <h2 className="text-2xl font-bold text-[#111317] dark:text-white mb-1">
                      5-Dimension Quality Engineering Diagnostic
                    </h2>
                    <p className="text-sm text-slate-500">
                      Select the option that best describes your current engineering workflow.
                    </p>
                  </div>
                  <span className="text-sm font-bold text-primary bg-blue-50 dark:bg-blue-950/30 px-3.5 py-1.5 rounded-full">
                    {answeredCount} / {totalQuestions} Answered
                  </span>
                </div>

                <div className="space-y-10">
                  {resource.questions.map((q) => (
                    <div key={q.id} className="space-y-4">
                      <h3 className="text-lg font-bold text-[#111317] dark:text-white">{q.question}</h3>
                      <div className="grid gap-3">
                        {q.options.map((opt) => {
                          const isSelected = answers[q.id] === opt.score;
                          return (
                            <button
                              key={opt.score}
                              type="button"
                              onClick={() => handleSelectOption(q.id, opt.score)}
                              className={`text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between gap-4 ${
                                isSelected
                                  ? 'border-primary bg-blue-50 dark:bg-blue-950/30/60 text-[#111317] dark:text-white font-semibold shadow-sm'
                                  : 'border-slate-200 dark:border-white/10 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              <span className="text-sm md:text-base">{opt.label}</span>
                              <span
                                className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${
                                  isSelected
                                    ? 'bg-primary text-white'
                                    : 'bg-slate-100 text-slate-500'
                                }`}
                              >
                                Level {opt.score}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10 flex justify-end">
                  <Button
                    type="button"
                    size="lg"
                    onClick={handleCompleteQuiz}
                    className="bg-[#111317] text-white hover:bg-[#262B35] dark:bg-white dark:text-[#0A0C10] dark:hover:bg-slate-200 font-bold px-8 py-6 h-auto rounded-xl text-base"
                  >
                    Calculate My QE Maturity Score
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            ) : (
              /* QUIZ RESULTS & PERSONALIZED ROADMAP */
              <div className="bg-white dark:bg-[#0A0C10] rounded-[4px] -lg border border-slate-200 dark:border-white/10 p-8 md:p-12 space-y-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-1">
                      Your Diagnostic Result
                    </span>
                    <h2 className="text-3xl font-extrabold text-[#111317] dark:text-white mb-0">
                      {matchedLevel.name}
                    </h2>
                  </div>
                  <div className="bg-[#F6F6F4] dark:bg-[#11141B] text-[#111317] dark:text-white px-6 py-4 rounded-[4px] border border-slate-300 dark:border-white/15 text-center">
                    <div className="text-3xl font-display font-semibold text-blue-700 dark:text-sky-400 tabular-nums">{totalScore} / 25</div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Maturity Index</div>
                  </div>
                </div>

                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">{matchedLevel.summary}</p>

                <div className="bg-[#F6F6F4] dark:bg-[#11141B] rounded-[4px] p-6 md:p-8 border border-slate-200 dark:border-white/10">
                  <h3 className="text-xl font-bold text-[#111317] dark:text-white mb-4 flex items-center gap-2">
                    <Award className="w-6 h-6 text-primary" />
                    Recommended 90-Day Transformation Roadmap
                  </h3>
                  <ul className="space-y-3">
                    {matchedLevel.recommendations.map((rec) => (
                      <li key={rec} className="flex items-start gap-3 text-slate-700 dark:text-slate-300 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Email Report Capture */}
                <div className="bg-blue-50 dark:bg-blue-950/30/70 border border-blue-200 rounded-[4px] p-6 md:p-8">
                  <h3 className="text-xl font-bold text-[#111317] dark:text-white mb-2">
                    Send Full Executive Benchmark Report to Your Inbox
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                    Receive a shareable PDF breakdown of your {matchedLevel.name} score along with architecture blueprints.
                  </p>
                  {emailSent ? (
                    <div className="flex items-center gap-2 text-green-700 font-bold">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Report sent to {email}!</span>
                    </div>
                  ) : (
                    <form onSubmit={handleSendReport} className="grid sm:grid-cols-3 gap-3">
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work email address *"
                        aria-label="Work email address"
                        required
                        className="bg-white dark:bg-[#0A0C10]"
                      />
                      <Input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company name"
                        aria-label="Company name"
                        className="bg-white dark:bg-[#0A0C10]"
                      />
                      <Button type="submit" disabled={isSending} className="bg-primary text-white font-bold">
                        {isSending ? 'Sending...' : 'Email My Report'}
                      </Button>
                    </form>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizCompleted(false);
                      setAnswers({});
                    }}
                    className="inline-flex items-center text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-primary"
                  >
                    <RotateCcw className="w-4 h-4 mr-1.5" />
                    Retake Assessment
                  </button>
                  <Button asChild>
                    <Link to="/contact#book">
                      Speak with an engineer <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* INTERACTIVE CHECKLIST VIEW (for ott-testing-checklist) */}
        {isChecklist && (
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 bg-white dark:bg-[#0A0C10] rounded-[4px] border border-slate-200 dark:border-white/10 p-8 md:p-10 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
                <div>
                  <h2 className="text-2xl font-bold text-[#111317] dark:text-white mb-1">
                    Interactive 25-Point OTT Release Checklist
                  </h2>
                  <p className="text-sm text-slate-500">
                    Click items to check them off as you audit your streaming pipeline, or download the full checklist.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadChecklistFile}
                  >
                    <Download className="w-4 h-4 mr-1.5" />
                    Download (.txt)
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => window.print()}
                  >
                    <Printer className="w-4 h-4 mr-1.5" />
                    Print / Save PDF
                  </Button>
                </div>
              </div>

              {resource.checklistCategories.map((cat) => (
                <div key={cat.category} className="space-y-3">
                  <h3 className="text-lg font-bold text-[#111317] dark:text-white bg-[#F6F6F4] dark:bg-[#11141B] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10">
                    {cat.category}
                  </h3>
                  <ul className="space-y-2.5">
                    {cat.items.map((item) => {
                      const isDone = Boolean(checkedItems[item]);
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() => toggleChecklistItem(item)}
                            className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                              isDone
                                ? 'bg-green-50/60 border-green-200 text-slate-500 line-through'
                                : 'bg-white dark:bg-[#0A0C10] border-slate-200 dark:border-white/10 hover:border-primary/40 text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {isDone ? (
                              <CheckSquare className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                            ) : (
                              <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                            )}
                            <span className="text-sm font-medium leading-relaxed">{item}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-1">
              <div className="bg-white dark:bg-[#0A0C10] rounded-[4px] border border-slate-200 dark:border-white/10 p-8 sticky top-28 space-y-6">
                <h3 className="text-xl font-bold text-[#111317] dark:text-white">
                  Get the OTT QA Checklist &amp; StreamAssure™ Guide
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Enter your work email to download the checklist and receive our Smart TV Device Matrix benchmark.
                </p>

                {emailSent ? (
                  <div className="bg-green-50 border border-green-200 rounded-[4px] p-5 text-center">
                    <CheckCircle2 className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <div className="font-bold text-[#111317] dark:text-white mb-1">Checklist Ready!</div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                      Your download has started and a copy was logged for {email}.
                    </p>
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleDownloadChecklistFile}
                      className="w-full"
                    >
                      Download Again
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSendReport} className="space-y-4">
                    <div>
                      <label
                        htmlFor="resource-email"
                        className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <Input
                        id="resource-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="resource-company"
                        className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Company / Platform
                      </label>
                      <Input
                        id="resource-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Streaming Network Inc."
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSending}
                      className="w-full bg-[#111317] text-white hover:bg-[#262B35] dark:bg-white dark:text-[#0A0C10] dark:hover:bg-slate-200 font-bold py-6 h-auto rounded-xl"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {isSending ? 'Preparing...' : 'Download Checklist Now'}
                    </Button>
                  </form>
                )}

                <div className="border-t border-slate-200 dark:border-white/10 pt-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Automate OTT QA
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
                    See how StreamAssure™ automates VMAF video scoring and ABR testing across 50+ real Smart TVs.
                  </p>
                  <Link
                    to="/products/streamassure"
                    className="text-sm font-bold text-primary hover:underline inline-flex items-center"
                  >
                    Explore StreamAssure™ <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResourcePage;
