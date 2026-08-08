import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';
import { universityService } from '../services/endpoints';
import { CardSkeleton, ErrorState, EmptyState } from '../components/common/States';

export default function Universities() {
  useSeo({
    title: 'MBBS Universities Abroad',
    description: 'Search and compare MBBS universities abroad by country, fees, and facilities.',
  });
  const [universities, setUniversities] = useState([]);
  const [meta, setMeta] = useState(null);
  const [status, setStatus] = useState('loading');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);

  const load = (query = '', pageNum = 1) => {
    setStatus('loading');
    universityService
      .list({ q: query, page: pageNum, limit: 12 })
      .then((res) => {
        setUniversities(res.data.universities);
        setMeta(res.data.meta);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  };

  useEffect(() => load(), []);

  return (
    <>
      <PageHero
        eyebrow="MBBS Abroad"
        title="Universities"
        description="Search by name, city, or country to compare tuition, hostel fees, and recognition."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 max-w-sm">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (setPage(1), load(q, 1))}
            className="input"
            placeholder="Search universities…"
            aria-label="Search universities"
          />
        </div>

        {status === 'loading' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}
        {status === 'error' && <ErrorState onRetry={() => load(q, page)} />}
        {status === 'success' && universities.length === 0 && (
          <EmptyState title="No universities found" description="Try a different search, or check back soon." />
        )}
        {status === 'success' && universities.length > 0 && (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {universities.map((u) => (
                <Link
                  key={u._id}
                  to={`/universities/${u.slug}`}
                  className="group rounded-2xl border border-line overflow-hidden hover:shadow-lg transition-shadow bg-white"
                >
                  <div className="h-40 bg-gradient-to-br from-oxblood/10 to-gold/10 flex items-center justify-center">
                    {u.coverImage?.url ? (
                      <img src={u.coverImage.url} alt={u.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-display text-lg text-oxblood/40 px-4 text-center">{u.name}</span>
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-xs uppercase tracking-wide text-gold font-mono">{u.country?.name} · {u.city}</p>
                    <h3 className="font-display text-lg font-semibold text-ink mt-1 group-hover:text-oxblood transition-colors">
                      {u.name}
                    </h3>
                    {u.tuitionFee?.amount && (
                      <p className="text-sm text-ink-soft mt-1.5 font-mono">
                        From {u.tuitionFee.currency} {u.tuitionFee.amount.toLocaleString()}/{u.tuitionFee.period}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {meta && meta.totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                <button
                  disabled={!meta.hasPrevPage}
                  onClick={() => { const p = page - 1; setPage(p); load(q, p); }}
                  className="px-4 py-2 rounded-full border border-line text-sm disabled:opacity-40 hover:border-oxblood transition-colors"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-sm text-ink-soft font-mono">Page {meta.page} of {meta.totalPages}</span>
                <button
                  disabled={!meta.hasNextPage}
                  onClick={() => { const p = page + 1; setPage(p); load(q, p); }}
                  className="px-4 py-2 rounded-full border border-line text-sm disabled:opacity-40 hover:border-oxblood transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
