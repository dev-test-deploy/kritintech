import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import { trackPageView } from '@/utils/analytics';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ServicesHubPage = lazy(() => import('@/pages/ServicesHubPage'));
const ServicePage = lazy(() => import('@/pages/ServicePage'));
const ProductsHubPage = lazy(() => import('@/pages/ProductsHubPage'));
const ProductPage = lazy(() => import('@/pages/ProductPage'));
const IndustriesHubPage = lazy(() => import('@/pages/IndustriesHubPage'));
const IndustryPage = lazy(() => import('@/pages/IndustryPage'));
const BlogHubPage = lazy(() => import('@/pages/BlogHubPage'));
const BlogArticlePage = lazy(() => import('@/pages/BlogArticlePage'));
const CaseStudiesHubPage = lazy(() => import('@/pages/CaseStudiesHubPage'));
const CaseStudyPage = lazy(() => import('@/pages/CaseStudyPage'));
const TestingCaseStudiesPage = lazy(() => import('@/pages/TestingCaseStudiesPage'));
const ResourcesHubPage = lazy(() => import('@/pages/ResourcesHubPage'));
const ResourcePage = lazy(() => import('@/pages/ResourcePage'));
const AgenticAISolutionsPage = lazy(() => import('@/pages/AgenticAISolutionsPage'));
const AIAutomationPage = lazy(() => import('@/pages/AIAutomationPage'));
const AIIntegrationServicesPage = lazy(() => import('@/pages/AIIntegrationServicesPage'));
const PricingPage = lazy(() => import('@/pages/PricingPage'));
const ServicesAndEngagementPricingPage = lazy(() => import('@/pages/ServicesAndEngagementPricingPage'));
const HowWeEngage = lazy(() => import('@/pages/HowWeEngage'));
const EngagementModelComparisonPage = lazy(() => import('@/pages/EngagementModelComparisonPage'));
const ROICalculatorPage = lazy(() => import('@/pages/ROICalculatorPage'));
const TestimonialsPage = lazy(() => import('@/pages/TestimonialsPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const ProjectAnalysisPage = lazy(() => import('@/pages/ProjectAnalysisPage'));
const ProjectAnalysisSuccessPage = lazy(() => import('@/pages/ProjectAnalysisSuccessPage'));
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('@/pages/TermsOfServicePage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-white dark:bg-black">
    <div className="flex flex-col items-center gap-4">
      <div className="w-9 h-9 border-2 border-[#0071E3]/20 dark:border-[#2997FF]/25 border-t-[#0071E3] dark:border-t-[#2997FF] rounded-full animate-spin" />
      <span className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] font-medium">Loading Kritin Tech...</span>
    </div>
  </div>
);

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    trackPageView(location.pathname, document.title);
  }, [location.pathname]);

  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Services */}
          <Route path="/services" element={<ServicesHubPage />} />
          <Route path="/services/ai-testing" element={<Navigate to="/services/ai-security-testing" replace />} />
          <Route path="/services/pricing" element={<Navigate to="/services-and-engagement-pricing" replace />} />
          <Route path="/tools/roi-calculator" element={<Navigate to="/roi-calculator" replace />} />
          <Route path="/how-we-engage/comparison" element={<Navigate to="/engagement-model-comparison" replace />} />
          <Route path="/services/:slug" element={<ServicePage />} />

          {/* Products */}
          <Route path="/products" element={<ProductsHubPage />} />
          <Route path="/products/:slug" element={<ProductPage />} />

          {/* Industries */}
          <Route path="/industries" element={<IndustriesHubPage />} />
          <Route path="/industries/:slug" element={<IndustryPage />} />

          {/* AI Dedicated Pages */}
          <Route path="/agentic-ai-solutions" element={<AgenticAISolutionsPage />} />
          <Route path="/ai-automation" element={<AIAutomationPage />} />
          <Route path="/ai-integration-services" element={<AIIntegrationServicesPage />} />

          {/* Case Studies & Testimonials */}
          <Route path="/case-studies" element={<CaseStudiesHubPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
          <Route path="/testing-case-studies" element={<TestingCaseStudiesPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />

          {/* Blog & Resources */}
          <Route path="/blog" element={<BlogHubPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          <Route path="/resources" element={<ResourcesHubPage />} />
          <Route path="/resources/:slug" element={<ResourcePage />} />

          {/* Pricing, ROI & Engagement */}
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/services-and-engagement-pricing" element={<ServicesAndEngagementPricingPage />} />
          <Route path="/how-we-engage" element={<HowWeEngage />} />
          <Route path="/engagement-model-comparison" element={<EngagementModelComparisonPage />} />
          <Route path="/roi-calculator" element={<ROICalculatorPage />} />

          {/* Company & Lead Capture */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/project-analysis" element={<ProjectAnalysisPage />} />
          <Route path="/project-analysis-success" element={<ProjectAnalysisSuccessPage />} />

          {/* Legal */}
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
