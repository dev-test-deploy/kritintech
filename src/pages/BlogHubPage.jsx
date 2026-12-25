import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SEO, getSEOConfig } from '@/components/SEO';
import { OptimizedImage } from '@/components/OptimizedImage';
import { blogData } from '@/data/blogData';

const CATEGORIES = [
  'All',
  'AI Testing',
  'Automation',
  'OTT',
  'Mobile',
  'Cloud',
  'FinTech',
  'Security',
  'Accessibility',
  'Performance',
];

export function BlogHubPage() {
  const seo = getSEOConfig('blog');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = blogData.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <SEO {...seo} />

      <section className="relative bg-brand-wash text-white py-24 md:py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.5] pointer-events-none" aria-hidden="true" />
        <div className="container relative z-10 mx-auto text-center max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow mb-5 justify-center text-blue-300"
          >
            Engineering Insights
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white"
          >
            Software Testing &amp; Agentic AI Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="text-xl text-slate-300 leading-relaxed"
          >
            Deep technical architectures, automation benchmarks, and practical guides written by Kritin Tech’s Principal Quality Architects.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16">
        {/* Search & Category Filter */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-12 flex flex-col lg:flex-row gap-6 justify-between items-center">
          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles & benchmarks..."
              aria-label="Search blog articles"
              className="pl-10 bg-slate-50 border-slate-200"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">No matching articles found</h2>
            <p className="text-slate-600 mb-6">Try clearing your search filter or selecting another topic.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="text-primary font-bold hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
                className="bg-white rounded-2xl shadow-premium hover:shadow-premium-lg border border-slate-200 overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1"
              >
                <Link to={`/blog/${post.slug}`} className="h-52 relative overflow-hidden bg-slate-200 block">
                  <OptimizedImage
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={450}
                    priority={idx < 3}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {post.category}
                  </span>
                </Link>

                <div className="p-7 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-3 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors leading-snug">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                    <span className="flex items-center text-xs font-semibold text-slate-700">
                      <User className="w-3.5 h-3.5 mr-1.5 text-primary" aria-hidden="true" />
                      {post.author}
                    </span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-primary font-bold text-sm inline-flex items-center hover:underline"
                    >
                      Read Guide
                      <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogHubPage;
