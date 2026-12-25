import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { servicesData } from '../src/data/servicesData.js';
import { productsData } from '../src/data/productsData.js';
import { industriesData } from '../src/data/industriesData.js';
import { caseStudiesData } from '../src/data/caseStudiesData.js';
import { blogData } from '../src/data/blogData.js';
import { resourcesData } from '../src/data/contentData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');
const SITE_URL = 'https://kritintech.com';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadBlock({ title, description, routePath, ogType = 'website', image = DEFAULT_IMAGE, noindex = false, jsonLd = null }) {
  const fullTitle = title.includes('Kritin') ? title : `${title} | Kritin Technologies`;
  const canonicalUrl = routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
  const safeTitle = escapeHtml(fullTitle);
  const safeDesc = escapeHtml(description);
  const safeImg = escapeHtml(image);
  const robotsContent = noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const imageDimTags =
    image === DEFAULT_IMAGE
      ? `\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`
      : '';

  let block = `<!--SEO_HEAD_START-->
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDesc}" />
    <meta name="robots" content="${robotsContent}" />
    <link rel="canonical" href="${canonicalUrl}" />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="Kritin Technologies" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:image" content="${safeImg}" />${imageDimTags}

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${canonicalUrl}" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${safeImg}" />`;

  if (jsonLd) {
    block += `\n    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  }

  block += `\n    <!--SEO_HEAD_END-->`;
  return block;
}

const staticRoutes = [
  {
    routePath: '/',
    title: 'AI Assurance, AI Testing, Harness & Context Engineering | Kritin Tech',
    description:
      'Kritin Tech delivers AI Assurance, AI Testing, Harness Engineering, Context Engineering, Ontology Creation, and enterprise Quality Engineering (OTT, Web, Mobile & Security) for production AI systems.',
  },
  {
    routePath: '/services',
    title: 'Software Development, Agentic AI & Quality Engineering Services',
    description:
      'Explore Kritin Technologies 11 specialized engineering practices across Agentic AI, Custom Software Development, Cloud & DevOps, OTT/Media QA, and Cybersecurity Testing.',
  },
  {
    routePath: '/products',
    title: 'Enterprise SaaS Platforms & AI Products',
    description:
      'Accelerate time-to-market with Kritin Technologies battle-tested enterprise SaaS platforms: HRMS, ERP, Healthcare Management, School Management, and E-Commerce Suite.',
  },
  {
    routePath: '/industries',
    title: 'Industry Solutions | FinTech, Healthcare, OTT Media, Retail & Manufacturing',
    description:
      'Domain-specific software engineering, Agentic AI automation, and regulatory compliance QA across Banking & FinTech, Healthcare, Media & OTT, E-Commerce, Education, and Manufacturing.',
  },
  {
    routePath: '/agentic-ai-solutions',
    title: 'Agentic AI Solutions | Autonomous Multi-Agent Workflows & Enterprise RAG',
    description:
      'Design, deploy, and govern autonomous Agentic AI workflows using LangGraph, CrewAI, and enterprise RAG with human-in-the-loop guardrails and OWASP LLM security.',
  },
  {
    routePath: '/ai-automation',
    title: 'Intelligent AI Process Automation | Self-Healing Enterprise Workflows',
    description:
      'Replace brittle rule-based RPA with cognitive AI process automation across document extraction, FinOps reconciliation, IT service desks, and supply chain operations.',
  },
  {
    routePath: '/ai-integration-services',
    title: 'Enterprise AI Integration Services | Secure LLM Gateways & RAG Pipelines',
    description:
      'Embed foundation models, vector databases, and semantic copilot interfaces directly into your existing ERP, CRM, and cloud microservices architecture.',
  },
  {
    routePath: '/case-studies',
    title: 'Enterprise Engineering & QA Case Studies',
    description:
      'Verified client outcomes across OTT streaming scale, FinTech zero-defect automation, HIPAA healthcare platforms, and Agentic AI workflow deployment.',
  },
  {
    routePath: '/testing-case-studies',
    title: 'Software Testing & QA Case Studies | Proven Defect Reduction',
    description:
      'Explore how Kritin Technologies Quality Engineering squads achieved 99.98% playback reliability, 88% faster regressions, and zero critical production escapes.',
  },
  {
    routePath: '/blog',
    title: 'Engineering & Quality Assurance Insights Blog',
    description:
      'Deep-dive technical articles on Agentic AI architecture, OTT streaming QA, cloud-native microservices, shift-left test automation, and OWASP LLM security.',
  },
  {
    routePath: '/resources',
    title: 'Interactive Engineering & QA Resources | Assessments & Checklists',
    description:
      'Free interactive tools for engineering leaders: Enterprise QE Maturity Assessment and 25-Point OTT & Media Streaming QA Release Checklist.',
  },
  {
    routePath: '/pricing',
    title: 'Transparent Software Engineering, AI & QA Engagement Pricing',
    description:
      'Predictable engagement models and transparent pricing tiers for dedicated QA squads, full-cycle product engineering pods, and enterprise SaaS platforms.',
  },
  {
    routePath: '/services-and-engagement-pricing',
    title: 'Detailed Service Rate Cards & Engagement Pricing',
    description:
      'Compare monthly pod pricing, hourly specialist rates, and deliverable milestones across Quality Engineering, Full-Stack Development, and Agentic AI.',
  },
  {
    routePath: '/how-we-engage',
    title: 'How We Engage | Agile Pod Delivery & SLA Governance',
    description:
      'Learn how Kritin Technologies integrates with your engineering organization in under 10 days with transparent sprint ceremonies and SLA-backed delivery.',
  },
  {
    routePath: '/engagement-model-comparison',
    title: 'Engagement Model Comparison | Dedicated Pods vs Fixed Scope vs T&M',
    description:
      'Side-by-side comparison of Dedicated Engineering Pods, Fixed-Scope Milestone Delivery, and Time & Materials Staff Augmentation.',
  },
  {
    routePath: '/roi-calculator',
    title: 'QA Test Automation & AI Engineering ROI Calculator',
    description:
      'Calculate your annual engineering cost savings, regression cycle reduction, and prevented production defect value with our interactive ROI calculator.',
  },
  {
    routePath: '/testimonials',
    title: 'Client Testimonials & Verified Engineering Reviews',
    description:
      'Read verified reviews from CTOs, VPs of Engineering, and Heads of QA across FinTech, OTT Media, Healthcare, and Enterprise SaaS.',
  },
  {
    routePath: '/about',
    title: 'About Kritin Technologies | Engineering Excellence & Zero-Defect Quality',
    description:
      'Meet the engineering leadership and global delivery pods behind Kritin Technologies—combining Agentic AI innovation, cloud architecture, and deep Quality Engineering.',
  },
  {
    routePath: '/contact',
    title: 'Contact Kritin Technologies | Book an Engineering Consultation',
    description:
      'Connect with our Principal AI Architects and Quality Engineering Directors. Receive a tailored technical roadmap within 4 business hours.',
  },
  {
    routePath: '/project-analysis',
    title: 'Request a Free Architecture & QA Project Analysis',
    description:
      'Submit your project requirements for a comprehensive architectural blueprint, QA automation coverage audit, and sprint delivery estimate.',
  },
  {
    routePath: '/project-analysis-success',
    title: 'Project Analysis Request Received',
    description:
      'Thank you for submitting your project requirements to Kritin Technologies. Our Principal Engineering team is preparing your custom roadmap.',
    noindex: true,
  },
  {
    routePath: '/privacy-policy',
    title: 'Privacy Policy | Data Protection & Security Practices',
    description:
      'Read how Kritin Technologies collects, processes, and safeguards personal and enterprise data in compliance with GDPR, CCPA, and SOC2 standards.',
  },
  {
    routePath: '/terms-of-service',
    title: 'Terms of Service | Legal Agreement & IP Protection',
    description:
      'Review the Terms of Service governing the use of Kritin Technologies website, software platforms, and enterprise engineering engagements.',
  },
];

// Build dynamic route list from data modules
const dynamicRoutes = [
  ...Object.values(servicesData)
    .filter((s) => !s.isAlias)
    .map((s) => {
      const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.title,
        description: s.shortDesc || s.description,
        provider: {
          '@type': 'Organization',
          name: 'Kritin Tech',
          url: SITE_URL,
        },
        url: `${SITE_URL}/services/${s.slug}`,
      };
      const jsonLd =
        Array.isArray(s.faqs) && s.faqs.length > 0
          ? [
              serviceSchema,
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: s.faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.a,
                  },
                })),
              },
            ]
          : serviceSchema;
      return {
        routePath: `/services/${s.slug}`,
        title: `${s.title} Services | Kritin Tech`,
        description: s.shortDesc || s.description,
        jsonLd,
      };
    }),
  ...Object.values(productsData).map((p) => ({
    routePath: `/products/${p.slug}`,
    title: `${p.title} - ${p.tagline}`,
    description: p.shortDesc || p.description,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: p.title,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      description: p.description,
      url: `${SITE_URL}/products/${p.slug}`,
    },
  })),
  ...Object.values(industriesData).map((ind) => ({
    routePath: `/industries/${ind.slug}`,
    title: `${ind.name} Software Engineering, AI & QA Solutions`,
    description: ind.description,
  })),
  ...caseStudiesData.map((cs) => ({
    routePath: `/case-studies/${cs.slug}`,
    title: `${cs.title} | Case Study`,
    description: cs.results || cs.challenge,
    ogType: 'article',
    image: cs.image || DEFAULT_IMAGE,
  })),
  ...blogData.map((post) => ({
    routePath: `/blog/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    ogType: 'article',
    image: post.image || DEFAULT_IMAGE,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.isoDate || post.date,
      author: {
        '@type': 'Person',
        name: post.author,
        jobTitle: post.authorRole,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Kritin Technologies',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
      },
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    },
  })),
  ...Object.values(resourcesData).map((res) => ({
    routePath: `/resources/${res.slug}`,
    title: res.title,
    description: res.description,
  })),
];

const allRoutes = [...staticRoutes, ...dynamicRoutes];

function runPrerender() {
  if (!fs.existsSync(templatePath)) {
    console.error(`Error: ${templatePath} does not exist. Run "vite build" first.`);
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf-8');
  const markerRegex = /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/;

  let count = 0;
  for (const route of allRoutes) {
    const headHtml = buildHeadBlock(route);
    const routeHtml = baseHtml.replace(markerRegex, headHtml);

    if (route.routePath === '/') {
      fs.writeFileSync(templatePath, routeHtml, 'utf-8');
    } else {
      const targetDir = path.join(distDir, route.routePath.replace(/^\//, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf-8');
    }
    count++;
  }

  console.log(`✓ Pre-rendered static SEO head metadata for ${count} routes into dist/`);
}

runPrerender();
