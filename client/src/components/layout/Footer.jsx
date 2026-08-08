import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiYoutube, FiLinkedin, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

const DESTINATIONS = [
  { label: 'MBBS in Russia', to: '/countries/russia' },
  { label: 'MBBS in Georgia', to: '/countries/georgia' },
  { label: 'MBBS in Kyrgyzstan', to: '/countries/kyrgyzstan' },
  { label: 'MBBS in Uzbekistan', to: '/countries/uzbekistan' },
  { label: 'MBBS in Armenia', to: '/countries/armenia' },
  { label: 'MBBS in Vietnam', to: '/countries/vietnam' },
];

const EXAMS = [
  { label: 'FMGE Exam Roadmap', to: '/exams/fmge' },
  { label: 'NMAT Exam Guide', to: '/exams/nmat' },
  { label: 'Eligibility Checklist', to: '/eligibility' },
  { label: 'Visa & Travel Support', to: '/visa-guidance' },
  { label: 'Knowledge Hub (Blogs)', to: '/blogs' },
];

const COMPANY = [
  { label: 'About Us', to: '/about' },
  { label: 'Student Testimonials', to: '/testimonials' },
  { label: 'Campus Gallery', to: '/gallery' },
  { label: 'Frequently Asked Questions', to: '/faqs' },
  { label: 'Contact Us', to: '/contact' },
];

const LEGAL = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Logo & Tagline */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-coral text-white flex items-center justify-center font-display font-semibold text-lg shadow-md">
                <FaGraduationCap size={22} />
              </div>
              <div>
                <span className="font-display text-xl font-bold tracking-tight text-white block leading-none">
                  Medico Overseas
                </span>
                <span className="text-[10px] font-medium text-gold tracking-wider uppercase block mt-1">
                  MBBS Abroad Consultancy
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs mb-6">
              Guiding Indian medical aspirants through every step of their MBBS abroad journey — from university selection to visa approval and airport reception.
            </p>

            <div className="flex gap-3">
              {[FiFacebook, FiInstagram, FiYoutube, FiLinkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:bg-coral hover:text-white hover:border-coral transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Destinations Column */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold mb-4 uppercase tracking-wider">Destinations</h4>
            <ul className="space-y-2.5">
              {DESTINATIONS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-xs text-white/70 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Exams & Resources Column */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold mb-4 uppercase tracking-wider">Resources & Exams</h4>
            <ul className="space-y-2.5">
              {EXAMS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-xs text-white/70 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {COMPANY.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-xs text-white/70 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="font-display text-sm font-semibold text-gold mb-4 uppercase tracking-wider">Legal & Policy</h4>
            <ul className="space-y-2.5">
              {LEGAL.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-xs text-white/70 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="mt-14 pt-8 border-t border-white/10 grid sm:grid-cols-3 gap-4 text-xs text-white/80">
          <div className="flex items-center gap-2.5">
            <FiMapPin className="text-coral shrink-0 text-base" /> Medico Overseas Tower, Guntur, Andhra Pradesh, India
          </div>
          <div className="flex items-center gap-2.5">
            <FiPhone className="text-coral shrink-0 text-base" /> +91 98765 43210 / +91 98765 43211
          </div>
          <div className="flex items-center gap-2.5">
            <FiMail className="text-coral shrink-0 text-base" /> info@medicooverseas.com
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/40 text-center flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Medico Overseas. All rights reserved.</span>
          <span className="text-[11px] text-white/50">NMC & WHO Recognized Medical University Guidance</span>
        </div>
      </div>
    </footer>
  );
}
