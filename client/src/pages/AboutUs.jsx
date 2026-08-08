import { Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import { FiCheckCircle, FiShield, FiUserCheck, FiCompass } from 'react-icons/fi';
import { FaGraduationCap, FaWhatsapp } from 'react-icons/fa';

const COUNSELLORS = [
  {
    name: 'Dr. Ananya Reddy',
    role: 'Senior Academic Advisor (Russia & Georgia)',
    experience: '10+ Years Experience',
    bio: 'Specialist in NMC regulations, university seat allocation, and FMGE curriculum alignment.',
    phone: '+919876543210',
  },
  {
    name: 'Vikramaditya Verma',
    role: 'Central Asia & Vietnam Specialist',
    experience: '8+ Years Experience',
    bio: 'Guided over 1,200+ students for MBBS in Uzbekistan, Kyrgyzstan, and Vietnam.',
    phone: '+919876543211',
  },
  {
    name: 'Priyanka Sharma',
    role: 'Visa & Documentation Head',
    experience: '7+ Years Experience',
    bio: '100% visa success rate across Russian, Georgian, and Armenian embassies.',
    phone: '+919876543212',
  },
];

const TIMELINE = [
  { year: '2014', title: 'Established Medico Overseas', desc: 'Started with a mission to eliminate hidden charges and provide transparent MBBS admissions.' },
  { year: '2017', title: 'NMC & WHO Partnership Network', desc: 'Expanded university tie-ups to 30+ government medical universities across 6 countries.' },
  { year: '2020', title: '5,000+ Students Milestone', desc: 'Crossed 5,000 successful admissions with dedicated on-ground Indian student coordinators.' },
  { year: '2026', title: 'India\'s Most Trusted Medical Consultancy', desc: 'Over 8,500+ doctors trained and practicing worldwide with 100% visa and admission approval.' },
];

export default function AboutUs() {
  useSeo({
    title: 'About Us — Medico Overseas MBBS Consultancy',
    description: 'Learn about Medico Overseas, India\'s most trusted MBBS abroad consultancy guiding students to top NMC/WHO recognized universities.',
  });

  return (
    <div className="space-y-16 py-10">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-10 -bottom-10 opacity-10 text-gold pointer-events-none">
            <FaGraduationCap size={320} />
          </div>
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/30">
              Meet Your Guide
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Transparent, Professional & Student-First Medical Admissions
            </h1>
            <p className="text-white/80 text-base leading-relaxed">
              At Medico Overseas, we are not just admission consultants — we are your personal mentors throughout your 6-year medical journey abroad.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-coral font-mono">Our Founding Mission</span>
          <h2 className="font-display text-3xl font-bold text-navy">Why 8,500+ Families Trust Medico Overseas</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Founded with the conviction that quality medical education should be accessible, safe, and transparent, Medico Overseas provides end-to-end guidance for Indian students aspiring to study MBBS abroad.
          </p>
          <p className="text-sm text-ink-soft leading-relaxed">
            From assisting with NEET score evaluation to securing official university invitations, handling visa documentation, organizing Indian food mess, and supporting students during FMGE/NExT prep — we stay with you every step of the way.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white border border-line flex items-start gap-3">
              <FiShield className="text-coral text-xl shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-navy text-sm">100% NMC & WHO</h4>
                <p className="text-xs text-ink-soft">Only verified government universities</p>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-line flex items-start gap-3">
              <FiUserCheck className="text-teal text-xl shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-navy text-sm">Zero Hidden Fees</h4>
                <p className="text-xs text-ink-soft">Direct fee payment to university</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-line shadow-lg space-y-6">
          <h3 className="font-display text-xl font-bold text-navy flex items-center gap-2">
            <FiCompass className="text-coral" /> Our Promises To Parents & Students
          </h3>

          <ul className="space-y-4 text-sm text-ink-soft">
            {[
              'Direct Admission in Government Medical Universities',
              'Dedicated Indian Hostel & 100% Pure Indian Food Mess',
              'On-Ground Indian Student Coordinators Available 24/7',
              'Special FMGE / NExT Coaching Classes from 1st Year',
              'Complete Visa Guarantee & Airport Pickup Reception',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <FiCheckCircle className="text-teal text-lg shrink-0 mt-0.5" />
                <span className="font-medium text-navy">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Milestone Timeline (Dashed route thread) */}
      <section className="bg-white py-16 border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-coral font-mono">Our Journey</span>
            <h2 className="font-display text-3xl font-bold text-navy mt-1">A Decade of Excellence in Medical Guidance</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Dashed connector line */}
            <div className="hidden md:block absolute top-6 left-12 right-12 h-0.5 journey-line-dashed z-0"></div>

            {TIMELINE.map((item, index) => (
              <div key={item.year} className="relative z-10 bg-ivory rounded-2xl p-6 border border-line hover:border-coral transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-coral text-white font-display font-bold text-lg flex items-center justify-center mb-4 shadow-md">
                  {item.year.slice(2)}
                </div>
                <span className="text-xs font-mono text-coral font-semibold">{item.year}</span>
                <h3 className="font-display font-bold text-navy text-base mt-1 mb-2">{item.title}</h3>
                <p className="text-xs text-ink-soft leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counsellor Profiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-coral font-mono">Expert Guidance</span>
          <h2 className="font-display text-3xl font-bold text-navy mt-1">Speak Directly With Senior Medical Counsellors</h2>
          <p className="text-sm text-ink-soft mt-2">Get personalized guidance tailored to your NEET score, budget, and career goals.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {COUNSELLORS.map((c) => (
            <div key={c.name} className="bg-white rounded-3xl p-6 border border-line shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-navy text-gold font-display font-bold text-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {c.name.split(' ')[1]?.[0] || 'M'}
              </div>
              <h3 className="font-display font-bold text-navy text-lg">{c.name}</h3>
              <p className="text-xs font-semibold text-coral mt-0.5">{c.role}</p>
              <span className="inline-block text-[10px] font-mono bg-ivory text-ink-soft px-2.5 py-1 rounded-full mt-2 font-medium">
                {c.experience}
              </span>
              <p className="text-xs text-ink-soft mt-3 leading-relaxed">{c.bio}</p>

              <a
                href={`https://wa.me/${c.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${c.name}, I want to speak regarding MBBS abroad.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full rounded-full bg-[#25D366] text-white text-xs font-semibold py-2.5 px-4 flex items-center justify-center gap-2 hover:bg-[#1EBE57] transition-colors"
              >
                <FaWhatsapp className="text-base" /> Chat on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy rounded-3xl p-8 sm:p-12 text-center text-white space-y-6">
          <h2 className="font-display text-3xl font-bold">Ready to Start Your MBBS Journey?</h2>
          <p className="text-white/80 text-sm max-w-xl mx-auto">
            Book a free 1-on-1 video counselling session with our experts today. No charges, no obligation.
          </p>
          <Link
            to="/enquiry"
            className="inline-flex rounded-full bg-coral text-white font-medium px-8 py-3 text-sm hover:bg-coral-dark transition-colors shadow-lg"
          >
            Get Free Profile Evaluation
          </Link>
        </div>
      </section>
    </div>
  );
}
