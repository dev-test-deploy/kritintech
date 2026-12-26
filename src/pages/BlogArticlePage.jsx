import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Calendar, Clock, Share2, ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { SEO, buildCanonicalUrl, SITE_CONFIG } from '@/components/SEO';
import { ScrollProgressBar } from '@/components/site/ScrollProgressBar';
import { CTABand } from '@/components/site/CTABand';
import { blogData } from '@/data/blogData';

export function BlogArticlePage() {
  const { slug } = useParams();
  const { toast } = useToast();
  const article = blogData.find((item) => item.slug === slug);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const canonicalPath = `/blog/${article.slug}`;
  const canonicalUrl = buildCanonicalUrl(canonicalPath);
  const relatedArticles = blogData.filter((item) => item.slug !== article.slug).slice(0, 3);

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.isoDate || '2026-05-01',
    dateModified: article.isoDate || '2026-10-19',
    author: {
      '@type': 'Organization',
      name: article.author || 'Kritin Tech Architecture Team',
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.siteName,
      logo: { '@type': 'ImageObject', url: SITE_CONFIG.logoUrl },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, text: article.excerpt, url: canonicalUrl });
        return;
      }
      await navigator.clipboard.writeText(canonicalUrl);
      toast({
        title: 'Link Copied',
        description: 'Article link copied to your clipboard.',
      });
    } catch {
      // ignore user cancellation
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <SEO
        title={article.title}
        description={article.excerpt}
        path={canonicalPath}
        type="article"
        author={article.author}
        publishedTime={article.isoDate}
        schema={blogPostingSchema}
      />

      <ScrollProgressBar />

      {/* Clean Apple Editorial Header */}
      <header className="relative overflow-hidden bg-white dark:bg-black pt-14 pb-12 md:pt-20 md:pb-14 border-b border-black/[0.06] dark:border-white/[0.08]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(0,113,227,0.06),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(41,151,255,0.12),transparent_70%)]"
        />
        <div className="container relative mx-auto px-6 max-w-4xl text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-[#161617] border border-black/[0.07] dark:border-white/[0.10] text-[11px] font-semibold uppercase tracking-[0.14em] mb-6">
            <span className="text-[#0066CC] dark:text-[#2997FF]">{article.category}</span>
            <span className="text-black/20 dark:text-white/25">•</span>
            <span className="inline-flex items-center text-[#6E6E73] dark:text-[#A1A1A6] normal-case font-medium tracking-normal">
              <Clock className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>

          <h1 className="hero-display font-display font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-5">
            {article.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#6E6E73] dark:text-[#A1A1A6] mb-8 leading-relaxed max-w-3xl mx-auto">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 border-t border-black/[0.06] dark:border-white/[0.08] pt-5 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
            <span className="inline-flex items-center font-medium">
              <Users className="w-4 h-4 mr-2 text-[#0066CC] dark:text-[#2997FF]" aria-hidden="true" />
              {article.author}
            </span>
            <span className="inline-flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-[#0066CC] dark:text-[#2997FF]" aria-hidden="true" />
              {article.date}
            </span>
            <Button type="button" variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
              Share
            </Button>
          </div>
        </div>
      </header>

      {/* Body + Sticky TOC + In-article CTA */}
      <div className="container mx-auto px-6 py-14 md:py-20 max-w-5xl">
        <div className="grid md:grid-cols-4 gap-10 lg:gap-14">
          <aside className="md:col-span-1 hidden md:block">
            <div className="sticky top-28 space-y-6">
              <div className="bg-[#FAFAF9] dark:bg-[#161617] p-5 rounded-2xl border border-slate-200/80 dark:border-white/10">
                <h2 className="font-semibold text-slate-900 dark:text-white mb-3 uppercase text-[11px] tracking-[0.14em]">
                  Contents
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                  {(article.sections || []).map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="hover:text-blue-600 dark:hover:text-sky-400 transition-colors block leading-snug"
                      >
                        {sec.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F5F5F7] dark:bg-[#161617] text-[#1D1D1F] dark:text-white p-5 rounded-2xl border border-slate-200 dark:border-white/15">
                <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  / Need help?
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  Talk to the architects who build these systems in production.
                </p>
                <Link
                  to="/contact#book"
                  className="inline-flex items-center justify-center w-full rounded-2xl bg-[#111317] dark:bg-white text-white dark:text-[#0A0C10] text-xs font-medium py-2.5 min-h-[38px] hover:bg-[#262B35] dark:hover:bg-slate-200 transition-colors"
                >
                  Book a 30-min call
                </Link>
              </div>
            </div>
          </aside>

          <article className="md:col-span-3">
            <div
              className="prose-article max-w-[68ch]"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* In-article consultation box */}
            <div className="mt-12 rounded-2xl bg-[#FAFAF9] dark:bg-[#161617] border border-slate-200/80 dark:border-white/10 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-display font-bold text-slate-950 dark:text-white mb-1">
                  {article.ctaText || 'Implementing this architecture?'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  We can review your current design on a quick 30-minute call.
                </p>
              </div>
              <Button asChild className="shrink-0">
                <Link to={article.ctaLink || '/contact#book'}>
                  Learn more <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </Button>
            </div>
          </article>
        </div>
      </div>

      {/* Related guides */}
      <section className="py-16 bg-alabaster border-t border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-2xl font-display font-bold text-slate-950 dark:text-white mb-8">
            Keep reading
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedArticles.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white dark:bg-[#161617] rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 hover:border-slate-300 transition-all flex flex-col"
              >
                <span className="text-xs font-semibold text-blue-600 dark:text-sky-400 mb-2">
                  {post.category} • {post.readTime}
                </span>
                <h3 className="font-display font-bold text-slate-950 dark:text-white text-base mb-2 group-hover:text-blue-600 dark:group-hover:text-sky-400">
                  {post.title}
                </h3>
                <span className="text-xs font-semibold text-slate-900 dark:text-white mt-auto pt-3 inline-flex items-center">
                  Read guide <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default BlogArticlePage;
