import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home, ChevronRight } from 'lucide-react';
import { buildCanonicalUrl } from '@/components/SEO';

const SEGMENT_LABELS = {
  ai: 'AI',
  qa: 'QA',
  qe: 'QE',
  ott: 'OTT',
  iot: 'IoT',
  saas: 'SaaS',
  roi: 'ROI',
  wcag: 'WCAG',
  fintech: 'FinTech',
  automagiq: 'AutoMagiQ™',
  streamassure: 'StreamAssure™',
  agentguard: 'AgentGuard™',
  perfscale: 'PerfScale™',
  qacentral: 'QACentral™',
  tools: 'Tools & Resources',
};

const SEGMENT_PATH_OVERRIDES = {
  '/tools': '/resources',
};

export const formatBreadcrumbLabel = (segment) => {
  if (!segment) return '';
  if (SEGMENT_LABELS[segment.toLowerCase()]) {
    return SEGMENT_LABELS[segment.toLowerCase()];
  }
  return segment
    .split('-')
    .map((word) => {
      const lower = word.toLowerCase();
      if (SEGMENT_LABELS[lower]) return SEGMENT_LABELS[lower];
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
};

export function Breadcrumb() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  const itemListElement = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: buildCanonicalUrl('/'),
    },
  ];

  const crumbs = segments.map((segment, index) => {
    const rawPath = `/${segments.slice(0, index + 1).join('/')}`;
    const resolvedPath = SEGMENT_PATH_OVERRIDES[rawPath] || rawPath;
    const label = formatBreadcrumbLabel(segment);
    const isLast = index === segments.length - 1;

    itemListElement.push({
      '@type': 'ListItem',
      position: index + 2,
      name: label,
      item: buildCanonicalUrl(resolvedPath),
    });

    return {
      key: rawPath,
      path: resolvedPath,
      label,
      isLast,
    };
  });

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>
      <nav
        aria-label="Breadcrumb"
        className="bg-white/95 dark:bg-black/95 py-2.5 px-6 border-b border-black/[0.05] dark:border-white/[0.08] mt-16 md:mt-[4.5rem]"
      >
        <div className="container mx-auto">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6]">
            <li>
              <Link
                to="/"
                className="hover:text-[#0066CC] dark:hover:text-[#2997FF] transition-colors flex items-center"
                aria-label="Navigate to Home"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <React.Fragment key={crumb.key}>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5 text-black/20 dark:text-white/25" />
                </li>
                <li>
                  {crumb.isLast ? (
                    <span className="text-[#1D1D1F] dark:text-[#F5F5F7] font-medium" aria-current="page">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link to={crumb.path} className="hover:text-[#0066CC] dark:hover:text-[#2997FF] transition-colors font-medium">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              </React.Fragment>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
}
