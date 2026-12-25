import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Calendar, Clock, User, Share2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { SEO, buildCanonicalUrl, SITE_CONFIG } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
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
    image: article.image,
    datePublished: article.isoDate || '2026-05-01',
    dateModified: article.isoDate || '2026-10-19',
    author: {
      '@type': 'Person',
      name: article.author,
      jobTitle: article.authorRole || 'Principal Quality Architect',
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.siteName,
      logo: {
        '@type': 'ImageObject',
        url: SITE_CONFIG.logoUrl,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: article.title,
          text: article.excerpt,
          url: canonicalUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(canonicalUrl);
      toast({
        title: 'Link Copied to Clipboard',
        description: 'You can now share this technical guide with your team.',
      });
    } catch {
      // Ignore user cancellation
    }
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <SEO
        title={article.title}
        description={article.excerpt}
        path={canonicalPath}
        image={article.image}
        type="article"
        author={article.author}
        publishedTime={article.isoDate}
        schema={blogPostingSchema}
      />

      {/* Article Hero */}
      <div className="bg-slate-900 text-white py-20 border-b border-slate-800">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 text-sm text-blue-400 font-bold mb-4 uppercase tracking-wider">
            <span className="bg-primary/20 border border-primary/30 px-3 py-1 rounded-full">
              {article.category}
            </span>
            <span>•</span>
            <span className="flex items-center text-slate-300 font-medium normal-case">
              <Clock className="w-4 h-4 mr-1.5" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight text-white">
            {article.title}
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6 text-slate-300 text-sm">
            <div className="flex items-center space-x-6">
              <span className="flex items-center font-medium">
                <User className="w-4 h-4 mr-2 text-primary" aria-hidden="true" />
                {article.author}
                {article.authorRole ? ` — ${article.authorRole}` : ''}
              </span>
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-primary" aria-hidden="true" />
                {article.date}
              </span>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="text-slate-200 hover:text-white hover:bg-slate-800"
            >
              <Share2 className="w-4 h-4 mr-2" aria-hidden="true" />
              Share Article
            </Button>
          </div>
        </div>
      </div>

      {/* Article Body + Interactive TOC */}
      <div className="container mx-auto px-6 py-12 max-w-5xl">
        <OptimizedImage
          src={article.image}
          alt={article.title}
          width={1200}
          height={600}
          priority
          className="w-full h-[360px] md:h-[440px] object-cover rounded-3xl mb-12 shadow-lg"
        />

        <div className="grid md:grid-cols-4 gap-12">
          {/* Interactive Table of Contents */}
          <aside className="md:col-span-1 hidden md:block">
            <div className="sticky top-28 bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h2 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider">
                Table of Contents
              </h2>
              <ul className="space-y-3 text-sm text-slate-600">
                {(article.sections || []).map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="hover:text-primary font-medium transition-colors block leading-snug"
                    >
                      {sec.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-xs text-slate-500 mb-3 font-medium">
                  Want to benchmark your team’s current maturity?
                </p>
                <Link
                  to="/resources/qe-maturity-assessment"
                  className="text-xs font-bold text-primary hover:underline inline-flex items-center"
                >
                  Take the 2-Min QE Quiz <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Rich Prose Content */}
          <div className="md:col-span-3">
            <div
              className="prose-article max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Inline CTA Box */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Ready to Implement This?
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Accelerate Your Quality Engineering with Kritin Tech
                </h3>
                <p className="text-slate-600 text-sm">
                  Book a technical architecture session or explore our purpose-built AI testing platforms.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground shrink-0 border-0 rounded-xl px-6 py-5 h-auto font-bold"
              >
                <Link to={article.ctaLink}>
                  {article.ctaText}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>

            {/* Author Bio */}
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex items-center gap-5">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-xl font-bold text-white shrink-0">
                {article.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg mb-1">
                  Written by {article.author}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {article.authorRole || 'Principal Quality Architect'} at Kritin Tech, specializing in enterprise test automation, cloud resilience, and Agentic AI validation frameworks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <section className="bg-slate-50 py-16 mt-12 border-t border-slate-200">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-2xl font-bold mb-8 text-slate-900">Related Engineering Guides</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/blog/${rel.slug}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all group flex flex-col"
              >
                <OptimizedImage
                  src={rel.image}
                  alt={rel.title}
                  width={600}
                  height={340}
                  className="w-full h-44 object-cover"
                />
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs font-bold text-primary uppercase mb-2 block">
                    {rel.category}
                  </span>
                  <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2 text-lg mb-2">
                    {rel.title}
                  </h3>
                  <span className="text-xs text-slate-500 mt-auto pt-2">{rel.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogArticlePage;
