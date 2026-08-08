import { useEffect, useState } from 'react';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';
import { faqService } from '../services/endpoints';
import { ErrorState, Spinner } from '../components/common/States';
import { FiPlus, FiMinus } from 'react-icons/fi';

export default function Faqs() {
  useSeo({ title: 'Frequently Asked Questions — Medico Overseas', description: 'Answers to common questions about MBBS abroad, admissions, and fees.' });
  const [faqs, setFaqs] = useState([]);
  const [status, setStatus] = useState('loading');
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    faqService.list({ limit: 100, sort: 'category,displayOrder' }).then((res) => {
      setFaqs(res.data.items || res.data.faqs || []);
      setStatus('success');
    }).catch(() => setStatus('error'));
  }, []);

  const grouped = faqs.reduce((acc, f) => {
    const cat = f.category || 'General Questions';
    (acc[cat] = acc[cat] || []).push(f);
    return acc;
  }, {});

  return (
    <>
      <PageHero eyebrow="Help & Support" title="Frequently Asked Questions" description="Everything students and parents commonly ask about studying MBBS abroad." />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {status === 'loading' && <Spinner className="py-20" />}
        {status === 'error' && <ErrorState message="Could not load FAQs right now." />}
        {status === 'success' && Object.entries(grouped).map(([cat, list]) => (
          <div key={cat} className="mb-10">
            <h2 className="font-display text-xl font-bold text-[#1F3864] mb-4">{cat}</h2>
            <div className="space-y-3">
              {list.map((f) => {
                const isOpen = openId === f._id;
                return (
                  <div
                    key={f._id}
                    className={`border border-[#E5E9F0] rounded-2xl overflow-hidden transition-colors ${
                      isOpen ? 'bg-[#F5F7FA]' : 'bg-[#FFFFFF]'
                    }`}
                  >
                    <button
                      onClick={() => setOpenId(isOpen ? null : f._id)}
                      className="w-full flex items-center justify-between gap-4 text-left px-6 py-4.5"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm font-semibold text-[#1F3864]">{f.question}</span>
                      <span className="w-7 h-7 rounded-full bg-[#E15B3F]/10 text-[#E15B3F] flex items-center justify-center shrink-0">
                        {isOpen ? <FiMinus size={16} /> : <FiPlus size={16} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-xs text-[#1F2937] leading-relaxed border-t border-[#E5E9F0]/60">
                        {f.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
