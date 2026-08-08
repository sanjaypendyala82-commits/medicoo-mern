import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown, FiPhone, FiSliders, FiAward } from 'react-icons/fi';
import { FaWhatsapp, FaGraduationCap } from 'react-icons/fa';
import NeetCheckerModal from '../common/NeetCheckerModal';
import CountryComparisonModal from '../common/CountryComparisonModal';

const DESTINATIONS = [
  { label: 'Russia', slug: 'russia' },
  { label: 'Georgia', slug: 'georgia' },
  { label: 'Kyrgyzstan', slug: 'kyrgyzstan' },
  { label: 'Uzbekistan', slug: 'uzbekistan' },
  { label: 'Armenia', slug: 'armenia' },
  { label: 'Vietnam', slug: 'vietnam' },
];

const EXAMS = [
  { label: 'FMGE Exam Roadmap', slug: 'fmge' },
  { label: 'NMAT Exam Guide', slug: 'nmat' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const [neetModalOpen, setNeetModalOpen] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 shadow-md">
        {/* Top Bar with Phone & WhatsApp */}
        <div className="bg-[#1F3864] text-white text-xs py-2 px-4 border-b border-white/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-4">
              <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-[#D4A24C] transition-colors font-medium">
                <FiPhone className="text-[#D4A24C]" /> +91 98765 43210
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi%20Medico%20Overseas!%20I%20want%20to%20get%20free%20MBBS%20counselling."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#25D366] transition-colors font-medium hidden sm:flex"
              >
                <FaWhatsapp className="text-[#25D366]" /> Live Chat
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setNeetModalOpen(true)}
                className="flex items-center gap-1 text-[11px] font-bold text-[#D4A24C] bg-[#D4A24C]/10 hover:bg-[#D4A24C]/20 px-3 py-1 rounded-full border border-[#D4A24C]/40 transition-colors shadow-sm"
              >
                <FiAward size={12} /> NEET Score Checker
              </button>
              <button
                onClick={() => setCompareModalOpen(true)}
                className="flex items-center gap-1 text-[11px] font-bold text-white bg-[#E15B3F] hover:bg-[#C9472E] px-3 py-1 rounded-full border border-white/20 transition-colors shadow-sm"
              >
                <FiSliders size={12} /> Compare Countries
              </button>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <nav className={`bg-white border-b border-[#E5E9F0] transition-all ${scrolled ? 'shadow-md py-1' : ''}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-10 h-10 rounded-2xl bg-[#1F3864] text-[#D4A24C] flex items-center justify-center shadow-md border border-[#D4A24C]/30">
                <FaGraduationCap size={22} />
              </div>
              <div>
                <span className="font-display text-xl font-bold tracking-tight text-[#1F3864] block leading-none">
                  Medico Overseas
                </span>
                <span className="text-[10px] font-bold text-[#E15B3F] tracking-wider uppercase block mt-1">
                  MBBS Abroad Consultancy
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1">
              <NavLink to="/" className={({ isActive }) => `px-3 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-[#E15B3F]' : 'text-[#1F3864] hover:text-[#E15B3F]'}`}>
                Home
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => `px-3 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-[#E15B3F]' : 'text-[#1F3864] hover:text-[#E15B3F]'}`}>
                About Us
              </NavLink>

              {/* Destinations Dropdown */}
              <div className="relative group" onMouseEnter={() => setOpenDropdown('destinations')} onMouseLeave={() => setOpenDropdown(null)}>
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-[#1F3864] hover:text-[#E15B3F] transition-colors">
                  Destinations <FiChevronDown className="text-xs transition-transform group-hover:rotate-180" />
                </button>
                {openDropdown === 'destinations' && (
                  <div className="absolute top-full left-0 pt-2 w-56">
                    <div className="bg-white border border-[#E5E9F0] rounded-2xl shadow-xl py-2 overflow-hidden">
                      <div className="px-4 py-1.5 text-[10px] uppercase font-bold text-[#E15B3F] tracking-wider bg-[#F5F7FA]">Top MBBS Countries</div>
                      {DESTINATIONS.map((d) => (
                        <NavLink key={d.slug} to={`/countries/${d.slug}`} className="block px-4 py-2 text-sm text-[#1F3864] hover:text-[#E15B3F] hover:bg-[#F5F7FA] font-medium">
                          MBBS in {d.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Exams Dropdown */}
              <div className="relative group" onMouseEnter={() => setOpenDropdown('exams')} onMouseLeave={() => setOpenDropdown(null)}>
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-[#1F3864] hover:text-[#E15B3F] transition-colors">
                  Exams <FiChevronDown className="text-xs transition-transform group-hover:rotate-180" />
                </button>
                {openDropdown === 'exams' && (
                  <div className="absolute top-full left-0 pt-2 w-56">
                    <div className="bg-white border border-[#E5E9F0] rounded-2xl shadow-xl py-2 overflow-hidden">
                      {EXAMS.map((e) => (
                        <NavLink key={e.slug} to={`/exams/${e.slug}`} className="block px-4 py-2 text-sm text-[#1F3864] hover:text-[#E15B3F] hover:bg-[#F5F7FA] font-medium">
                          {e.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/blogs" className={({ isActive }) => `px-3 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-[#E15B3F]' : 'text-[#1F3864] hover:text-[#E15B3F]'}`}>
                Blogs
              </NavLink>
              <NavLink to="/testimonials" className={({ isActive }) => `px-3 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-[#E15B3F]' : 'text-[#1F3864] hover:text-[#E15B3F]'}`}>
                Testimonials
              </NavLink>
              <NavLink to="/gallery" className={({ isActive }) => `px-3 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-[#E15B3F]' : 'text-[#1F3864] hover:text-[#E15B3F]'}`}>
                Gallery
              </NavLink>
              <NavLink to="/faqs" className={({ isActive }) => `px-3 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-[#E15B3F]' : 'text-[#1F3864] hover:text-[#E15B3F]'}`}>
                FAQs
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) => `px-3 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-[#E15B3F]' : 'text-[#1F3864] hover:text-[#E15B3F]'}`}>
                Contact Us
              </NavLink>
            </div>

            {/* CTA Button per Table: #E15B3F bg, white text */}
            <div className="hidden lg:block">
              <Link
                to="/enquiry"
                className="inline-flex items-center rounded-full bg-[#E15B3F] text-white text-sm font-bold px-6 py-2.5 hover:bg-[#C9472E] transition-all shadow-md hover:shadow-lg"
              >
                Get Free Counselling
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-2xl text-[#1F3864] p-1"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {/* Mobile Menu Drawer */}
          {mobileOpen && (
            <div className="lg:hidden border-t border-[#E5E9F0] px-4 pb-6 pt-2 bg-white max-h-[85vh] overflow-y-auto">
              <div className="space-y-1">
                <NavLink to="/" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-[#1F3864]">Home</NavLink>
                <NavLink to="/about" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-[#1F3864]">About Us</NavLink>

                <div className="py-2 border-y border-[#E5E9F0] my-2">
                  <span className="text-xs font-bold text-[#E15B3F] uppercase tracking-wider block mb-2">Destinations</span>
                  <div className="grid grid-cols-2 gap-2">
                    {DESTINATIONS.map((d) => (
                      <NavLink key={d.slug} to={`/countries/${d.slug}`} onClick={() => setMobileOpen(false)} className="text-xs font-medium text-[#1F3864] bg-[#F5F7FA] p-2 rounded-lg">
                        MBBS in {d.label}
                      </NavLink>
                    ))}
                  </div>
                </div>

                <div className="py-2 border-b border-[#E5E9F0] mb-2">
                  <span className="text-xs font-bold text-[#E15B3F] uppercase tracking-wider block mb-2">Exam Roadmaps</span>
                  <div className="flex gap-2">
                    {EXAMS.map((e) => (
                      <NavLink key={e.slug} to={`/exams/${e.slug}`} onClick={() => setMobileOpen(false)} className="text-xs font-medium text-[#1F3864] bg-[#F5F7FA] p-2 rounded-lg flex-1 text-center">
                        {e.label}
                      </NavLink>
                    ))}
                  </div>
                </div>

                <NavLink to="/blogs" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-[#1F3864]">Blogs</NavLink>
                <NavLink to="/testimonials" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-[#1F3864]">Testimonials</NavLink>
                <NavLink to="/gallery" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-[#1F3864]">Gallery</NavLink>
                <NavLink to="/faqs" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-[#1F3864]">FAQs</NavLink>
                <NavLink to="/contact" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-[#1F3864]">Contact Us</NavLink>
              </div>

              <div className="mt-4 space-y-2">
                <button
                  onClick={() => { setMobileOpen(false); setNeetModalOpen(true); }}
                  className="w-full rounded-full bg-[#1F3864] text-white text-xs font-bold py-3 flex items-center justify-center gap-1.5 shadow-md"
                >
                  <FiAward className="text-[#D4A24C]" /> Check NEET Score Eligibility
                </button>
                <Link
                  to="/enquiry"
                  onClick={() => setMobileOpen(false)}
                  className="w-full rounded-full bg-[#E15B3F] text-white text-xs font-bold py-3 flex items-center justify-center shadow-md"
                >
                  Get Free Counselling
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Modals */}
      <NeetCheckerModal isOpen={neetModalOpen} onClose={() => setNeetModalOpen(false)} />
      <CountryComparisonModal isOpen={compareModalOpen} onClose={() => setCompareModalOpen(false)} />
    </>
  );
}
