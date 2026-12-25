import React from 'react';
import { Helmet } from 'react-helmet-async';

export const SITE_CONFIG = {
  siteName: 'Kritin Tech',
  baseUrl: 'https://kritintech.com',
  twitterHandle: '@kritintech',
  defaultImage: 'https://kritintech.com/og-image.png',
  logoSrc: '/logo.png',
  logoUrl: 'https://kritintech.com/logo.png',
};

export const buildCanonicalUrl = (path = '/') => {
  if (!path) return `${SITE_CONFIG.baseUrl}/`;
  if (path.startsWith('http')) {
    return path.replace('https://www.kritintech.com', SITE_CONFIG.baseUrl);
  }
  const cleanPath = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
  return `${SITE_CONFIG.baseUrl}${cleanPath.startsWith('/') ? '' : '/'}${cleanPath}`;
};

export const PAGE_SEO_PRESETS = {
  home: {
    title: 'AI Assurance, AI Testing, Harness & Context Engineering | Kritin Tech',
    description:
      'Kritin Tech delivers AI Assurance, AI Testing, Harness Engineering, Context Engineering, Ontology Creation, and enterprise Quality Engineering (OTT, Web, Mobile & Security) for production AI systems.',
    keywords:
      'AI assurance, AI testing, harness engineering, context engineering, ontology creation, knowledge graphs, agentic AI testing, RAG evaluation, quality engineering, test automation, Kritin Tech',
    path: '/',
    type: 'website',
  },
  services: {
    title: 'Software Testing & QA Services | Kritin Tech',
    description:
      'Comprehensive QA services and software testing solutions including test automation, mobile testing, OTT streaming validation, cloud testing, and AI security testing.',
    keywords: 'QA services, software testing, test automation, cloud testing, OTT testing, Kritin Tech services',
    path: '/services',
    type: 'website',
  },
  products: {
    title: 'Intelligent AI Test Automation Products | Kritin Tech',
    description:
      'Discover Kritin Tech’s proprietary AI testing platforms: AutoMagiQ™, StreamAssure™, AgentGuard™, PerfScale™, and QACentral™ for enterprise quality engineering.',
    keywords: 'AI testing tools, test automation products, AutoMagiQ, StreamAssure, AgentGuard, PerfScale, QACentral',
    path: '/products',
    type: 'website',
  },
  industries: {
    title: 'Industry-Specific QA & Software Testing | Kritin Tech',
    description:
      'Specialized Quality Engineering and AI testing for FinTech, Healthcare, OTT & Media, IoT & Devices, E-commerce, SaaS, and Mobile sectors.',
    keywords: 'FinTech testing, Healthcare QA, OTT testing, IoT device testing, industry software testing, Kritin Tech',
    path: '/industries',
    type: 'website',
  },
  about: {
    title: 'About Kritin Tech | AI Quality Engineering & Agentic AI Experts',
    description:
      'Learn about Kritin Tech’s mission, leadership team, and global engineering centers revolutionizing software testing through AI automation and agentic workflows.',
    keywords: 'About Kritin Tech, software testing company, QA experts, AI testing consultants',
    path: '/about',
    type: 'website',
  },
  contact: {
    title: 'Contact Kritin Tech | QA Services & Agentic AI Consulting',
    description:
      'Get in touch with Kritin Tech for expert QA services, test automation, OTT device labs, and agentic AI solution consultations.',
    keywords: 'Contact Kritin Tech, software testing consultation, QA services contact, agentic AI consulting',
    path: '/contact',
    type: 'website',
  },
  blog: {
    title: 'Software Testing & Agentic AI Engineering Blog | Kritin Tech',
    description:
      'Deep technical guides, benchmarks, and best practices in Agentic AI testing, Playwright vs Cypress automation, OTT streaming QA, and FinTech security.',
    keywords: 'software testing blog, AI testing insights, test automation trends, Kritin Tech blog',
    path: '/blog',
    type: 'website',
  },
};

export const getSEOConfig = (pageKey, custom = null) => {
  if (custom) {
    return {
      title: custom.title?.includes('Kritin') ? custom.title : `${custom.title} | Kritin Tech`,
      description: custom.description || PAGE_SEO_PRESETS.home.description,
      keywords: custom.keywords || PAGE_SEO_PRESETS.home.keywords,
      url: buildCanonicalUrl(custom.path || custom.url || '/'),
      image: custom.image || SITE_CONFIG.defaultImage,
      type: custom.type || 'website',
      noindex: Boolean(custom.noindex),
      schema: custom.schema || null,
    };
  }
  const preset = PAGE_SEO_PRESETS[pageKey] || PAGE_SEO_PRESETS.home;
  return {
    title: preset.title,
    description: preset.description,
    keywords: preset.keywords,
    url: buildCanonicalUrl(preset.path),
    image: preset.image || SITE_CONFIG.defaultImage,
    type: preset.type || 'website',
    noindex: false,
    schema: null,
  };
};

export function SEO({
  title,
  description,
  keywords,
  path,
  url,
  image,
  type = 'website',
  author,
  publishedTime,
  noindex = false,
  schema = null,
}) {
  const fullTitle = title
    ? title.includes('Kritin')
      ? title
      : `${title} | ${SITE_CONFIG.siteName}`
    : PAGE_SEO_PRESETS.home.title;
  const metaDescription = description || PAGE_SEO_PRESETS.home.description;
  const canonicalUrl = buildCanonicalUrl(path || url || '/');
  const ogImage = image || SITE_CONFIG.defaultImage;
  const verificationCode = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION;

  const schemas = Array.isArray(schema) ? schema : schema ? [schema] : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      {author && <meta name="author" content={author} />}
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <link rel="canonical" href={canonicalUrl} />
      {verificationCode && <meta name="google-site-verification" content={verificationCode} />}

      {/* OpenGraph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={SITE_CONFIG.siteName} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content={SITE_CONFIG.twitterHandle} />

      {/* Page-specific JSON-LD Structured Data */}
      {schemas.map((item, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
