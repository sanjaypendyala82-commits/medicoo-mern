import { useEffect, useState } from 'react';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';
import { testimonialService } from '../services/endpoints';
import { CardSkeleton, ErrorState, EmptyState } from '../components/common/States';
import { FaStar } from 'react-icons/fa';

export default function Testimonials() {
  useSeo({ title: 'Student Testimonials', description: 'Hear from students who went abroad for MBBS with Sarathi Overseas.' });
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    testimonialService.list({ limit: 30 }).then((res) => {
      setItems(res.data.items);
      setStatus('success');
    }).catch(() => setStatus('error'));
  }, []);

  return (
    <>
      <PageHero eyebrow="Student Voices" title="Testimonials" description="Real experiences from students we've guided abroad." />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {status === 'loading' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        )}
        {status === 'error' && <ErrorState />}
        {status === 'success' && items.length === 0 && <EmptyState title="No testimonials yet" description="Check back soon." />}
        {status === 'success' && items.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((t) => (
              <div key={t._id} className="rounded-2xl border border-line p-6 bg-white flex flex-col">
                <div className="flex text-gold gap-0.5 mb-3">
                  {Array.from({ length: t.rating || 5 }).map((_, i) => <FaStar key={i} size={13} />)}
                </div>
                <p className="text-sm text-ink-soft leading-relaxed flex-1">&ldquo;{t.message}&rdquo;</p>
                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-line">
                  {t.photo?.url ? (
                    <img src={t.photo.url} alt={t.studentName} className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gold-soft flex items-center justify-center font-display text-oxblood">
                      {t.studentName?.[0]}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-ink">{t.studentName}</p>
                    {t.university?.name && <p className="text-xs text-ink-soft">{t.university.name}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
