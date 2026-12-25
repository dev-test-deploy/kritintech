import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { sanitizeInput, validateEmail } from '@/utils/security';
import { emailService } from '@/services/emailService';

const INITIAL_MESSAGES = [
  {
    id: 1,
    text: 'Hi there! 👋 How can our Quality Engineering & Agentic AI architects help you today?',
    sender: 'bot',
  },
];

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const [leadEmail, setLeadEmail] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const generateReply = (messageText) => {
    const lower = messageText.toLowerCase();
    if (lower.includes('price') || lower.includes('cost') || lower.includes('quote')) {
      return 'Our engagement models start at $3,500/mo for Project-Based QA and scale to Dedicated Teams or AI Outcome-Based models. Enter your work email below and an architect will send you a tailored estimate!';
    }
    if (lower.includes('ott') || lower.includes('stream')) {
      return 'We specialize in OTT & Smart TV validation powered by StreamAssure™ across Tizen, webOS, Roku, Apple TV, and Fire TV. Would you like a demo or our 25-point OTT checklist?';
    }
    if (lower.includes('agent') || lower.includes('llm') || lower.includes('ai')) {
      return 'We build and validate autonomous AI workflows using AgentGuard™ for hallucination detection, RAG groundedness, and OWASP LLM security. Drop your email below to connect with an AI Principal Architect.';
    }
    if (lower.includes('service') || lower.includes('test')) {
      return 'We offer Test Automation (AutoMagiQ™), Mobile/Device Lab Testing, Cloud Load Testing (PerfScale™), Accessibility (WCAG 2.2), and AI Security Testing. Which area is your top priority?';
    }
    return 'Thanks for reaching out! Share your work email below so our Quality Engineering team can follow up directly with a detailed answer.';
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const cleanText = sanitizeInput(inputValue.trim());
    const userMsg = { id: Date.now(), text: cleanText, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const replyText = generateReply(cleanText);
      setMessages((prev) => [...prev, { id: Date.now() + 1, text: replyText, sender: 'bot' }]);
      setIsTyping(false);
    }, 650);
  };

  const handleLeadCapture = async (e) => {
    e.preventDefault();
    const cleanEmail = sanitizeInput(leadEmail.trim());
    if (!validateEmail(cleanEmail)) return;

    const transcript = messages.map((m) => `[${m.sender.toUpperCase()}]: ${m.text}`).join('\n');
    await emailService.sendChatLeadNotification({
      email: cleanEmail,
      transcript,
    });
    setLeadSubmitted(true);
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 2,
        text: `Got it! We've sent your conversation transcript to our solutions team and will reach out to ${cleanEmail} shortly.`,
        sender: 'bot',
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-16 right-0 w-80 sm:w-96 bg-white rounded-2xl shadow-elevated border border-slate-200 overflow-hidden mb-3 flex flex-col"
            role="dialog"
            aria-label="Kritin Tech Support Chat"
          >
            <div className="bg-[#090E1A] p-4 flex justify-between items-center text-white shrink-0">
              <div>
                <h4 className="font-bold text-base text-white mb-0.5">Kritin Tech Solutions Desk</h4>
                <p className="text-xs text-slate-300 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                  QE &amp; AI Architects Online
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white transition-colors p-1 rounded"
                aria-label="Close chat window"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 bg-slate-50 h-72 overflow-y-auto flex flex-col gap-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[85%] p-3 rounded-xl text-sm shadow-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white self-end rounded-tr-sm'
                      : 'bg-white border border-slate-100 text-slate-700 self-start rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {isTyping && (
                <div className="bg-white border border-slate-100 text-slate-400 self-start p-3.5 rounded-xl rounded-tl-sm shadow-sm flex gap-1.5 items-center">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>
              )}

              {/* Quick Lead Capture inside Chat after user sends first message */}
              {messages.length > 1 && !leadSubmitted && (
                <form
                  onSubmit={handleLeadCapture}
                  className="bg-blue-50/90 border border-blue-200 rounded-xl p-3 mt-1 space-y-2"
                >
                  <label htmlFor="chat-lead-email" className="block text-xs font-bold text-slate-800">
                    Want an engineer to reply by email?
                  </label>
                  <div className="flex gap-1.5">
                    <Input
                      id="chat-lead-email"
                      type="email"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="h-8 text-xs bg-white border-blue-200"
                    />
                    <Button type="submit" size="sm" className="h-8 px-3 text-xs shrink-0">
                      Connect
                    </Button>
                  </div>
                </form>
              )}

              {leadSubmitted && (
                <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded-lg p-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Connected! You can also book a full assessment anytime.</span>
                </div>
              )}

              <div ref={endRef} className="h-1" />
            </div>

            <div className="px-3 py-2 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span>Need a tailored proposal?</span>
              <Link
                to="/project-analysis"
                onClick={() => setIsOpen(false)}
                className="font-bold text-primary hover:underline"
              >
                Start Free Assessment →
              </Link>
            </div>

            <form
              onSubmit={handleSendMessage}
              className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0"
            >
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about QA, OTT, or Agentic AI..."
                aria-label="Type your chat message"
                maxLength={500}
                className="flex-grow bg-slate-50 border-slate-200 focus-visible:ring-primary"
                disabled={isTyping}
              />
              <Button
                type="submit"
                size="icon"
                aria-label="Send chat message"
                disabled={!inputValue.trim() || isTyping}
                className="bg-primary hover:bg-primary/90 text-white shrink-0 disabled:opacity-50"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-950 text-white rounded-full flex items-center justify-center shadow-elevated ring-1 ring-white/15 hover:bg-slate-800 hover:scale-105 transition-all"
        aria-label={isOpen ? 'Close support chat' : 'Open support chat'}
      >
        {isOpen ? (
          <X className="w-6 h-6" aria-hidden="true" />
        ) : (
          <MessageSquare className="w-6 h-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
