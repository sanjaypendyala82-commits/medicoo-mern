import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';
import { countryService } from '../services/endpoints';
import { CardSkeleton, ErrorState, EmptyState } from '../components/common/States';

export default function Countries() {
  useSeo({ title: 'MBBS Abroad Countries', description: 'Explore countries where you can pursue MBBS abroad, including fees, eligibility, and admission details.' });
  const [countries, setCountries] = useState([]);
  const [status, setStatus] = useState('loading');
  const [q, setQ] = useState('');

  const load = (query = '') => {
    setStatus('loading');
    countryService.list({ q: query, limit: 24 }).then((res) => {
      setCountries(res.data.countries);
      setStatus('success');
    }).catch(() => setStatus('error'));
  };

  useEffect(() => load(), []);

  return (
    <>
      <PageHero eyebrow="MBBS Abroad" title="Countries" description="Compare study destinations by fees, eligibility, and recognition." />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 max-w-sm">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load(q)}
            className="input"
            placeholder="Search countries…"
            aria-label="Search countries"
          />
        </div>

        {status === 'loading' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}
        {status === 'error' && <ErrorState onRetry={() => load(q)} />}
        {status === 'success' && countries.length === 0 && (
          <EmptyState title="No countries found" description="Try a different search, or check back soon." />
        )}
        {status === 'success' && countries.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((c) => (
              <Link key={c._id} to={`/countries/${c.slug}`} className="group rounded-2xl border border-line overflow-hidden hover:shadow-lg transition-shadow bg-white">
                <div className="h-40 bg-gradient-to-br from-oxblood/10 to-gold/10 flex items-center justify-center">
                  {c.coverImage?.url ? <img src={c.coverImage.url} alt={c.name} className="w-full h-full object-cover" /> : <span className="font-display text-xl text-oxblood/40">{c.name}</span>}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-ink group-hover:text-oxblood transition-colors">{c.name}</h3>
                  <p className="text-sm text-ink-soft mt-1.5 line-clamp-2">{c.overview}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
