import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Users, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SEO, getSEOConfig } from '@/components/SEO';
import { PageHero } from '@/components/site/PageHero';
import { CTABand } from '@/components/site/CTABand';
import { blogData } from '@/data/blogData';

export function BlogHubPage() {
  const seo = getSEOConfig('blog');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(blogData.map((p) => p.category))];

  const filteredPosts = blogData.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0C10]">
      <SEO {...seo} />

      <PageHero
        eyebrow="Engineering Perspectives"
        title="Technical guides on AI assurance and quality engineering"
        description="Deep architecture blueprints, eval benchmarks, and practical engineering notes from our delivery teams."
      />

      <section className="py-16 md:py-24 bg-alabaster border-b border-slate-200/70 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="bg-white dark:bg-[#11141B] p-5 rounded-[4px] border border-slate-200/80 dark:border-white/10 mb-10 flex flex-col lg:flex-row gap-5 justify-between items-stretch lg:items-center">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 min-h-[40px] rounded-full text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides..."
                aria-label="Search blog articles"
                className="pl-10 h-10 rounded-full bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/15"
              />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10">
              <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2">
                No matching guides found
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-blue-600 dark:text-sky-400 font-semibold hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group bg-white dark:bg-[#11141B] rounded-[4px] border border-slate-200/80 dark:border-white/10 p-7 hover:border-slate-300 dark:hover:border-white/25 hover:border-slate-400 dark:hover:border-white/25 transition-all flex flex-col"
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-4">
                    <span className="text-blue-600 dark:text-sky-400 font-semibold">{post.category}</span>
                    <span aria-hidden="true">•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="text-lg font-display font-bold text-slate-950 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3 text-xs mt-auto">
                    <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400">
                      Read <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABand />
    </div>
  );
}

export default BlogHubPage;
