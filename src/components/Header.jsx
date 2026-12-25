import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAnalytics } from '@/utils/analytics';
import { BrandLogo } from '@/components/BrandLogo';

const NAV_MENUS = {
  services: [
    { title: 'All QA & AI Services', path: '/services' },
    { title: 'AI Assurance & Governance', path: '/services/ai-assurance' },
    { title: 'Harness Engineering', path: '/services/harness-engineering' },
    { title: 'Test Automation', path: '/services/test-automation' },
    { title: 'OTT Platform Testing', path: '/services/ott-testing' },
    { title: 'Mobile App Testing', path: '/services/mobile-testing' },
    { title: 'Device & Firmware Testing', path: '/services/device-testing' },
    { title: 'AI & Security Testing', path: '/services/ai-security-testing' },
    { title: 'Agentic AI Testing', path: '/services/agentic-ai-testing' },
    { title: 'Performance & Load Testing', path: '/services/performance-testing' },
    { title: 'Accessibility Testing (WCAG)', path: '/services/accessibility-testing' },
    { title: 'Cloud Resilience Testing', path: '/services/cloud-testing' },
  ],
  solutions: [
    { title: 'AI Assurance & Governance', path: '/services/ai-assurance' },
    { title: 'Harness Engineering & Evals', path: '/services/harness-engineering' },
    { title: 'Context Engineering & RAG', path: '/services/context-engineering' },
    { title: 'Ontology Creation & Graphs', path: '/services/ontology-engineering' },
    { title: 'Agentic AI Solutions', path: '/agentic-ai-solutions' },
    { title: 'AI Business Process Automation', path: '/ai-automation' },
    { title: 'AI Integration Services', path: '/ai-integration-services' },
    { title: 'AI & Agentic Workflows', path: '/services/ai-agentic-workflows' },
  ],
  products: [
    { title: 'AutoMagiQ™ (Self-Healing QA)', path: '/products/automagiq' },
    { title: 'StreamAssure™ (OTT Testing)', path: '/products/streamassure' },
    { title: 'AgentGuard™ (AI Agent Safety)', path: '/products/agentguard' },
    { title: 'PerfScale™ (Cloud Load & Chaos)', path: '/products/perfscale' },
    { title: 'QACentral™ (Unified QE Hub)', path: '/products/qacentral' },
  ],
  industries: [
    { title: 'OTT & Media Streaming', path: '/industries/ott-media' },
    { title: 'FinTech & Banking', path: '/industries/fintech' },
    { title: 'Healthcare & Life Sciences', path: '/industries/healthcare' },
    { title: 'IoT & Connected Devices', path: '/industries/iot-devices' },
    { title: 'E-Commerce & Retail', path: '/industries/ecommerce' },
    { title: 'Enterprise SaaS & Cloud', path: '/industries/saas' },
    { title: 'Mobile Super-Apps', path: '/industries/mobile' },
  ],
  resources: [
    { title: 'Resources Hub', path: '/resources' },
    { title: 'Interactive ROI Calculator', path: '/roi-calculator' },
    { title: 'QE Maturity Assessment Quiz', path: '/resources/qe-maturity-assessment' },
    { title: 'OTT Streaming QA Checklist', path: '/resources/ott-testing-checklist' },
    { title: 'Client Case Studies', path: '/case-studies' },
    { title: 'Testing & QA Case Studies', path: '/testing-case-studies' },
    { title: 'Engineering Blog & Guides', path: '/blog' },
    { title: 'Client Testimonials', path: '/testimonials' },
    { title: 'How We Engage', path: '/how-we-engage' },
  ],
};

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { trackEvent } = useAnalytics();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (label, category = 'Navigation') => {
    trackEvent('nav_click', category, label);
    setMobileOpen(false);
    setActiveDropdown(null);
  };

  const handleCtaClick = (label) => {
    trackEvent('cta_click', 'Header', label);
  };

  const toggleSection = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const siteNavSchema = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    name: ['Services', 'AI Solutions', 'Products', 'Industries', 'Resources', 'Pricing', 'About', 'Contact'],
    url: [
      'https://kritintech.com/services',
      'https://kritintech.com/agentic-ai-solutions',
      'https://kritintech.com/products',
      'https://kritintech.com/industries',
      'https://kritintech.com/resources',
      'https://kritintech.com/pricing',
      'https://kritintech.com/about',
      'https://kritintech.com/contact',
    ],
  };

  const renderDesktopDropdown = (label, key, items, parentPath) => (
    <li
      className="relative group h-full flex items-center"
      onMouseEnter={() => setActiveDropdown(key)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <Link
        to={parentPath}
        className="flex items-center gap-1 text-slate-600 hover:text-slate-950 font-medium py-2 whitespace-nowrap transition-colors"
        onClick={() => handleNavClick(label, 'Dropdown Parent')}
        aria-haspopup="true"
        aria-expanded={activeDropdown === key}
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            activeDropdown === key ? 'rotate-180 text-slate-950' : 'text-slate-400 group-hover:rotate-180 group-hover:text-slate-700'
          }`}
          aria-hidden="true"
        />
      </Link>
      <AnimatePresence>
        {activeDropdown === key && (
          <motion.ul
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full left-0 w-72 bg-white border border-slate-200/80 rounded-2xl shadow-elevated p-2 z-50 mt-0.5"
            role="menu"
          >
            {items.map((item) => (
              <li key={item.path} role="none">
                <Link
                  role="menuitem"
                  to={item.path}
                  className="block rounded-xl px-3.5 py-2 text-sm text-slate-600 hover:text-slate-950 hover:bg-slate-50 font-medium transition-colors"
                  onClick={() => handleNavClick(item.title, `Dropdown ${label}`)}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );

  const renderMobileAccordion = (label, key, items, allLink = null, allLabel = null) => {
    const isOpen = activeDropdown === key;
    return (
      <div className="border-b border-slate-100 pb-3">
        <button
          type="button"
          onClick={() => toggleSection(key)}
          aria-expanded={isOpen}
          className="flex justify-between items-center w-full text-lg font-semibold text-slate-900 py-1"
        >
          <span>{label}</span>
          <ChevronDown
            className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-primary' : ''
            }`}
            aria-hidden="true"
          />
        </button>
        {isOpen && (
          <ul className="pl-4 flex flex-col space-y-2.5 mt-3 mb-2 border-l-2 border-primary/20">
            {allLink && (
              <li>
                <Link
                  to={allLink}
                  className="text-primary font-semibold text-sm flex items-center"
                  onClick={() => handleNavClick(allLabel || `All ${label}`, 'Mobile Nav')}
                >
                  {allLabel || `Explore All ${label}`} →
                </Link>
              </li>
            )}
            {items.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="text-slate-600 hover:text-primary text-sm font-medium block py-0.5"
                  onClick={() => handleNavClick(item.title, 'Mobile Nav')}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(siteNavSchema)}</script>
      </Helmet>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 inset-x-0 border-b border-slate-200/70 z-50 ${
          mobileOpen ? 'bg-white' : 'bg-white/90 backdrop-blur-md'
        }`}
        role="banner"
      >
        <div className="container mx-auto px-4 xl:px-6 relative">
          <div className="flex items-center justify-between gap-3 xl:gap-6 h-16 md:h-[4.5rem]">
            <Link
              to="/"
              className="flex items-center shrink-0 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 rounded-lg"
              onClick={() => handleNavClick('Logo')}
              aria-label="Kritin Tech Home"
            >
              <BrandLogo variant="light" size="md" />
            </Link>

            <nav className="hidden lg:flex items-center h-full" aria-label="Primary Navigation">
              <ul className="flex items-center space-x-3.5 xl:space-x-6 text-[13.5px] xl:text-[14.5px] h-full">
                {renderDesktopDropdown('Services', 'services', NAV_MENUS.services, '/services')}
                {renderDesktopDropdown(
                  'AI Solutions',
                  'solutions',
                  NAV_MENUS.solutions,
                  '/agentic-ai-solutions'
                )}
                {renderDesktopDropdown('Products', 'products', NAV_MENUS.products, '/products')}
                {renderDesktopDropdown('Industries', 'industries', NAV_MENUS.industries, '/industries')}
                {renderDesktopDropdown('Resources', 'resources', NAV_MENUS.resources, '/resources')}
                <li className="flex items-center h-full">
                  <Link
                    to="/pricing"
                    onClick={() => handleNavClick('Pricing')}
                    className="text-slate-600 hover:text-slate-950 font-medium whitespace-nowrap transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
                <li className="flex items-center h-full">
                  <Link
                    to="/about"
                    onClick={() => handleNavClick('About')}
                    className="text-slate-600 hover:text-slate-950 font-medium whitespace-nowrap transition-colors"
                  >
                    About
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="hidden lg:flex items-center space-x-1.5 xl:space-x-2.5 shrink-0">
              <Link
                to="/contact"
                onClick={() => handleCtaClick('Contact Sales')}
                className="text-sm font-medium text-slate-700 hover:text-slate-950 px-3 py-2 rounded-full hover:bg-slate-100/80 transition-colors whitespace-nowrap"
              >
                Contact
              </Link>
              <Button
                asChild
                size="sm"
                className="bg-slate-950 text-white hover:bg-slate-800 rounded-full px-4 xl:px-5 min-h-[2.375rem] h-auto py-2 text-sm shadow-soft transition-all font-semibold whitespace-nowrap"
              >
                <Link to="/project-analysis" onClick={() => handleCtaClick('Book a Consultation')}>
                  <span className="xl:hidden">Book Audit</span>
                  <span className="hidden xl:inline">Book a Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 text-gray-700 hover:text-primary transition-colors relative rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden fixed inset-x-0 top-16 md:top-[4.5rem] bottom-0 z-40 bg-white border-t border-slate-100 overflow-y-auto overscroll-contain shadow-2xl"
          >
            <nav className="container mx-auto flex flex-col px-6 py-5 space-y-2 pb-16" aria-label="Mobile Navigation">
                <Link
                  to="/"
                  className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-3"
                  onClick={() => handleNavClick('Home', 'Mobile Nav')}
                >
                  Home
                </Link>

                {renderMobileAccordion(
                  'QA & Testing Services',
                  'mob-services',
                  NAV_MENUS.services,
                  '/services',
                  'All QA & Testing Services'
                )}
                {renderMobileAccordion(
                  'AI Solutions',
                  'mob-solutions',
                  NAV_MENUS.solutions,
                  '/agentic-ai-solutions',
                  'Explore Agentic AI Solutions'
                )}
                {renderMobileAccordion(
                  'Products & Platforms',
                  'mob-products',
                  NAV_MENUS.products,
                  '/products',
                  'All AI Testing Products'
                )}
                {renderMobileAccordion(
                  'Industries',
                  'mob-industries',
                  NAV_MENUS.industries,
                  '/industries',
                  'All Industries We Serve'
                )}
                {renderMobileAccordion(
                  'Resources, Blog & Tools',
                  'mob-resources',
                  NAV_MENUS.resources,
                  '/resources',
                  'Open Resources Hub'
                )}

                <Link
                  to="/pricing"
                  className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-3 pt-1"
                  onClick={() => handleNavClick('Pricing', 'Mobile Nav')}
                >
                  Pricing & Engagement Models
                </Link>
                <Link
                  to="/about"
                  className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-3 pt-1"
                  onClick={() => handleNavClick('About', 'Mobile Nav')}
                >
                  About Kritin Tech
                </Link>
                <Link
                  to="/contact"
                  className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-3 pt-1"
                  onClick={() => handleNavClick('Contact', 'Mobile Nav')}
                >
                  Contact Sales
                </Link>

                <div className="pt-4 flex flex-col gap-3">
                  <Button
                    asChild
                    className="bg-slate-950 hover:bg-slate-800 text-white py-3.5 min-h-[3rem] h-auto text-base font-semibold w-full shadow-soft rounded-full"
                  >
                    <Link
                      to="/project-analysis"
                      onClick={() => {
                        handleCtaClick('Mobile Book a Consultation');
                        setMobileOpen(false);
                      }}
                    >
                      Book a Consultation
                      <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-slate-200 text-slate-900 hover:bg-slate-50 py-3.5 min-h-[3rem] h-auto text-base font-semibold w-full rounded-full"
                  >
                    <Link
                      to="/roi-calculator"
                      onClick={() => {
                        handleNavClick('Mobile ROI Calculator', 'Mobile Nav');
                        setMobileOpen(false);
                      }}
                    >
                      Calculate Your QA Automation ROI
                    </Link>
                  </Button>
                </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
