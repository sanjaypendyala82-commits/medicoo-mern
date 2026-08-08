import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const STEPS = [
  { step: '01', title: 'Free Counselling', desc: 'Personalized evaluation based on your 12th marks, NEET score, and budget preference.' },
  { step: '02', title: 'University Selection', desc: 'Choose from NMC/WHO recognized government universities with Indian mess.' },
  { step: '03', title: 'Documentation & Admission', desc: 'Submit marksheets for official university offer letter & ministry invitation.' },
  { step: '04', title: 'Visa & Flight Arrival', desc: 'Guaranteed student visa processing, flight booking, and airport reception by our team.' },
];

export default function AdmissionProcessPreview() {
  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-coral font-mono">Admission Journey</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mt-1">4-Step Admission Pathway</h2>
          <p className="text-sm text-ink-soft mt-2">Hassle-free process managed completely by Medico Overseas expert team.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Dashed connector line */}
          <div className="hidden md:block absolute top-6 left-12 right-12 h-0.5 journey-line-dashed z-0"></div>

          {STEPS.map((item) => (
            <div key={item.step} className="relative z-10 bg-white rounded-3xl p-6 border border-line shadow-sm hover:border-coral transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-navy text-gold font-display font-bold text-lg flex items-center justify-center mb-4 shadow-md">
                {item.step}
              </div>
              <h3 className="font-display font-bold text-navy text-base mb-2">{item.title}</h3>
              <p className="text-xs text-ink-soft leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/admission-process"
            className="inline-flex items-center gap-2 rounded-full bg-coral text-white text-xs font-semibold px-6 py-3 hover:bg-coral-dark transition-colors shadow-md"
          >
            <span>Learn Complete Document Checklist</span>
            <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
