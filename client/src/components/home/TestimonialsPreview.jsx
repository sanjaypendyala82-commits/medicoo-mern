import { useEffect, useState } from 'react';
import { testimonialService } from '../../services/endpoints';
import { Spinner } from '../common/States';
import { FaQuoteLeft } from 'react-icons/fa';

export default function TestimonialsPreview() {
  const [testimonials, setTestimonials] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    testimonialService
      .list({ limit: 3 })
      .then((res) => {
        setTestimonials(res.data.items || res.data.testimonials || []);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, []);

  if (status === 'loading') return <Spinner />;
  if (status !== 'success' || testimonials.length === 0) return null;

  return (
    <section className="bg-white border-y border-[#E5E9F0] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E15B3F] font-mono">Student Stories</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1F3864] mt-1">
            What Students & Parents Say
          </h2>
          <p className="text-sm text-[#1F2937]/70 mt-2">Real experiences from students pursuing MBBS abroad with Medico Overseas.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t._id} className="rounded-3xl border border-[#E5E9F0] p-6 relative bg-[#F5F7FA] space-y-4 hover:shadow-lg transition-shadow">
              <div className="w-10 h-10 rounded-2xl bg-[#E15B3F]/10 text-[#E15B3F] flex items-center justify-center">
                <FaQuoteLeft size={18} />
              </div>
              <p className="text-xs text-[#1F2937] leading-relaxed italic">"{t.message}"</p>
              <div className="pt-2 border-t border-[#E5E9F0]">
                <p className="font-display font-bold text-[#1F3864] text-sm">{t.studentName}</p>
                <span className="text-[10px] text-[#E15B3F] font-medium block">Verified Medico Overseas Student</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
