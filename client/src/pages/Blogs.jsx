import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';
import { blogService } from '../services/endpoints';
import { CardSkeleton, ErrorState, EmptyState } from '../components/common/States';

export default function Blogs() {
  useSeo({ title: 'Blog', description: 'Guides and insights on studying MBBS abroad, admissions, FMGE, and student life.' });
  const [blogs, setBlogs] = useState([]);
  const [status, setStatus] = useState('loading');
  const [q, setQ] = useState('');

  const load = (query = '') => {
    setStatus('loading');
    blogService.list({ q: query, limit: 12 }).then((res) => {
      setBlogs(res.data.blogs);
      setStatus('success');
    }).catch(() => setStatus('error'));
  };

  useEffect(() => load(), []);

  return (
    <>
      <PageHero eyebrow="Resources" title="Blog" description="Practical guides on admissions, eligibility, and student life abroad." />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 max-w-sm">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load(q)}
            className="input"
            placeholder="Search articles…"
            aria-label="Search blog"
          />
        </div>

        {status === 'loading' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}
        {status === 'error' && <ErrorState onRetry={() => load(q)} />}
        {status === 'success' && blogs.length === 0 && (
          <EmptyState title="No articles yet" description="Check back soon for new guides." />
        )}
        {status === 'success' && blogs.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((b) => (
              <Link key={b._id} to={`/blogs/${b.slug}`} className="group rounded-2xl border border-line overflow-hidden hover:shadow-lg transition-shadow bg-white">
                <div className="h-44 bg-gradient-to-br from-oxblood/10 to-gold/10">
                  {b.featuredImage?.url && <img src={b.featuredImage.url} alt={b.featuredImage.alt || b.title} className="w-full h-full object-cover" />}
                </div>
                <div className="p-5">
                  {b.category?.name && <p className="text-xs uppercase tracking-wide text-gold font-mono mb-1.5">{b.category.name}</p>}
                  <h3 className="font-display text-lg font-semibold text-ink group-hover:text-oxblood transition-colors">{b.title}</h3>
                  <p className="text-sm text-ink-soft mt-1.5 line-clamp-2">{b.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
