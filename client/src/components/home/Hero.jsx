import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPhoneCall, FiAward, FiSliders, FiCheckCircle } from 'react-icons/fi';
import InteractiveGlobe from './InteractiveGlobe';
import NeetCheckerModal from '../common/NeetCheckerModal';
import CountryComparisonModal from '../common/CountryComparisonModal';

export default function Hero() {
  const [neetOpen, setNeetOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-[#1F3864] via-[#16294A] to-[#1F3864] text-white">
        {/* Subtle Background Dashed Flight Path Route Line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 journey-line-dashed opacity-25 pointer-events-none hidden md:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Hero Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#E15B3F] px-3.5 py-1.5 rounded-full shadow-md">
              <span>✈️ Your Medical Journey Guide</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] font-bold text-white">
              Direct Admission in Top <span className="text-[#E15B3F] underline underline-offset-4 decoration-gold">NMC & WHO</span> Recognized Universities
            </h1>

            <p className="text-white/80 text-base sm:text-lg max-w-xl leading-relaxed">
              Medico Overseas guides Indian medical aspirants through every step of their MBBS abroad journey — from university selection and NEET score evaluation to visa approval and Indian hostel reception.
            </p>

            {/* Action Buttons per Color Table */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                to="/enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E15B3F] text-white font-semibold px-7 py-3.5 hover:bg-[#C9472E] transition-all shadow-lg text-sm"
              >
                <span>Get Free Counselling</span> <FiArrowRight />
              </Link>
              <button
                onClick={() => setNeetOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 text-white font-semibold px-6 py-3.5 border border-white/20 hover:bg-white hover:text-[#1F3864] transition-all text-sm shadow-sm"
              >
                <FiAward className="text-gold" /> Check NEET Eligibility
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap gap-4 text-xs font-medium text-white/90">
              <span className="flex items-center gap-1.5">
                <FiCheckCircle className="text-[#E15B3F]" /> 100% English Medium
              </span>
              <span className="flex items-center gap-1.5">
                <FiCheckCircle className="text-[#E15B3F]" /> Indian Mess & Hostel
              </span>
              <span className="flex items-center gap-1.5">
                <FiCheckCircle className="text-[#E15B3F]" /> FMGE / NExT Coaching
              </span>
            </div>

            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white/90 hover:text-[#E15B3F] transition-colors pt-2"
            >
              <FiPhoneCall className="text-[#E15B3F]" /> Call Senior Advisor: +91 98765 43210
            </a>
          </motion.div>

          {/* Hero Right: 3D Interactive Earth Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center"
          >
            <InteractiveGlobe />

            <button
              onClick={() => setCompareOpen(true)}
              className="mt-2 w-full max-w-sm rounded-full bg-[#E15B3F] text-white font-semibold text-xs py-3 px-4 flex items-center justify-center gap-2 hover:bg-[#C9472E] transition-colors shadow-xl"
            >
              <FiSliders /> Compare All 6 MBBS Destinations Side-by-Side
            </button>
          </motion.div>
        </div>
      </section>

      {/* Modals */}
      <NeetCheckerModal isOpen={neetOpen} onClose={() => setNeetOpen(false)} />
      <CountryComparisonModal isOpen={compareOpen} onClose={() => setCompareOpen(false)} />
    </>
  );
}
