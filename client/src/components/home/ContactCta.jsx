import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

export default function ContactCta() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-8 rounded-3xl overflow-hidden border border-[#E5E9F0] shadow-xl">
        <div className="bg-[#1F3864] text-white p-10 lg:p-14 flex flex-col justify-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E15B3F] font-mono">
            Speak With Senior Advisors
          </span>
          <h2 className="font-display text-3xl font-bold leading-tight">
            Talk to a Senior Counsellor Before You Decide Anything
          </h2>
          <p className="text-white/80 text-sm leading-relaxed">
            No pressure, no hidden fees — just an honest evaluation of your 12th PCB marks, NEET score, budget, and destination preference.
          </p>
          <div className="pt-2">
            <Link
              to="/enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-[#E15B3F] text-white font-bold px-7 py-3.5 hover:bg-[#C9472E] transition-all shadow-md text-sm"
            >
              <span>Book Your Free Call</span>
              <FiArrowRight />
            </Link>
          </div>
        </div>
        <div className="min-h-[280px] bg-white border border-[#E5E9F0]">
          <iframe
            title="Medico Overseas Office Location"
            src="https://www.google.com/maps?q=Guntur,Andhra+Pradesh,India&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
