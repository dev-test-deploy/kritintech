import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, CheckCircle2, Calendar, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { sanitizeInput, validateEmail, checkRateLimit } from '@/utils/security';
import { emailService } from '@/services/emailService';

export function ChatWidget() {
  const [visible, setVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [error, setError] = useState('');

  // Keep hero metrics completely clear on mobile and desktop until user scrolls
  useEffect(() => {
    const onScroll = () => {
      if (isOpen) {
        setVisible(true);
        return;
      }
      setVisible(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const cleanName = sanitizeInput(name.trim());
    const cleanEmail = sanitizeInput(email.trim());
    const cleanMsg = sanitizeInput(message.trim());

    if (cleanName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!validateEmail(cleanEmail)) {
      setError('Please enter a valid work email.');
      return;
    }
    if (cleanMsg.length < 8) {
      setError('Please share a brief line about what you need.');
      return;
    }

    setSubmitting(true);
    try {
      checkRateLimit('quick_connect', 3, 60000);
      const res = await emailService.sendContactNotification({
        name: cleanName,
        email: cleanEmail,
        phone: '',
        company: '',
        serviceInterest: 'Quick Connect — Talk to an Architect',
        message: cleanMsg,
      });
      setSubmittedRef(res.referenceId || 'KT-QC');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(err.message || 'Unable to send right now. Please email sales@kritintech.com.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!visible && !isOpen) return null;

  return (
    <div className="fixed bottom-20 lg:bottom-5 right-5 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-16 right-0 w-[calc(100vw-2.5rem)] max-w-sm bg-white dark:bg-[#0D1322] rounded-2xl shadow-elevated border border-slate-200 dark:border-white/15 overflow-hidden mb-3"
            role="dialog"
            aria-label="Talk to a Kritin Tech Architect"
          >
            <div className="bg-[#090E1A] p-4 flex justify-between items-start text-white">
              <div>
                <h2 className="font-display font-bold text-base text-white mb-0.5">
                  Talk to an Architect
                </h2>
                <p className="text-xs text-slate-400">
                  Direct to our engineering leads — no bots. Reply within 1 business day.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors p-1.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full"
                aria-label="Close architect inquiry panel"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4">
              {submittedRef ? (
                <div className="py-4 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" aria-hidden="true" />
                  <h3 className="font-display font-bold text-slate-950 dark:text-white text-base mb-0">
                    Message sent to our team
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Reference <span className="font-mono font-semibold">{submittedRef}</span>. A principal architect will reply directly by email within 1 business day.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setSubmittedRef(null)}
                  >
                    Send another note
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-label="Your name"
                    required
                    disabled={submitting}
                    className="h-10 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/15 dark:text-white"
                  />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work email"
                    aria-label="Work email"
                    required
                    disabled={submitting}
                    className="h-10 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/15 dark:text-white"
                  />
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What are you building or testing?"
                    aria-label="What are you building or testing?"
                    required
                    disabled={submitting}
                    className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                  />
                  {error && (
                    <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>
                  )}
                  <Button type="submit" disabled={submitting} className="w-full">
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                        Send to Engineering Lead
                      </>
                    )}
                  </Button>
                </form>
              )}

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10">
                <Link
                  to="/contact#book"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 text-xs font-semibold text-blue-600 dark:text-sky-400 hover:underline py-1.5 min-h-[36px]"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  Prefer a live call? Book 30 min →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="h-12 px-4 sm:h-12 bg-slate-950 dark:bg-white text-white dark:text-slate-950 rounded-full flex items-center gap-2 shadow-elevated ring-1 ring-white/15 hover:bg-slate-800 dark:hover:bg-slate-200 transition-all text-sm font-semibold"
        aria-label={isOpen ? 'Close architect inquiry panel' : 'Talk to an architect'}
      >
        {isOpen ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <>
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Talk to an Architect</span>
          </>
        )}
      </button>
    </div>
  );
}
