import { useEffect, useState } from 'react';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';
import { galleryService } from '../services/endpoints';
import { CardSkeleton, ErrorState, EmptyState } from '../components/common/States';

const CATEGORIES = ['All', 'Campus', 'Event', 'Student Life', 'Office', 'Other'];

export default function Gallery() {
  useSeo({ title: 'Gallery', description: 'Photos from partner campuses, student events, and our offices.' });
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [category, setCategory] = useState('All');

  const load = (cat) => {
    setStatus('loading');
    galleryService.list(cat === 'All' ? { limit: 40 } : { category: cat, limit: 40 }).then((res) => {
      setItems(res.data.items);
      setStatus('success');
    }).catch(() => setStatus('error'));
  };

  useEffect(() => load(category), [category]);

  return (
    <>
      <PageHero eyebrow="Visuals" title="Gallery" description="A look at campus life, events, and our office." />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full text-sm border transition-colors ${category === c ? 'bg-oxblood text-paper border-oxblood' : 'border-line text-ink-soft hover:border-oxblood'}`}
            >
              {c}
            </button>
          ))}
        </div>

        {status === 'loading' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}
        {status === 'error' && <ErrorState onRetry={() => load(category)} />}
        {status === 'success' && items.length === 0 && <EmptyState title="No photos yet" description="Check back soon." />}
        {status === 'success' && items.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((g) => (
              <div key={g._id} className="rounded-xl overflow-hidden aspect-square bg-gradient-to-br from-oxblood/10 to-gold/10">
                <img src={g.image.url} alt={g.image.alt || g.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
