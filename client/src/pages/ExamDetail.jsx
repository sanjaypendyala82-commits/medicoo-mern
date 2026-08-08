import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import { FiCheckCircle, FiXCircle, FiCalendar, FiBookOpen, FiAward, FiArrowRight } from 'react-icons/fi';

const EXAM_DATA = {
  fmge: {
    title: 'FMGE (Foreign Medical Graduate Examination) / NExT',
    subtitle: 'Comprehensive preparation roadmap for Indian medical graduates returning from abroad.',
    overview: 'The Foreign Medical Graduate Examination (FMGE), also known as the Medical Council of India Screening Test, is a mandatory licensure examination conducted by the National Board of Examinations (NBE) for Indian citizens holding MBBS degrees from abroad.',
    checklist: [
      { text: 'Completed 5.5 / 6 Years MBBS from an NMC & WHO recognized university', default: true },
      { text: 'Qualified NEET exam in the year of admission abroad', default: true },
      { text: 'Minimum 50% marks in 10+2 (PCB)', default: true },
      { text: 'Possess official Eligibility Certificate issued by NMC/MCI', default: true },
      { text: 'Completed 12-month internship at recognized university/hospital', default: false },
    ],
    roadmap: [
      { step: '01', title: 'University Completion', desc: 'Graduate from an NMC recognized foreign medical university after completing 6 years of English medium study.' },
      { step: '02', title: 'NBE Registration', desc: 'Submit degree certificates, NEET scorecard, and passport to NBE for FMGE exam registration.' },
      { step: '03', title: 'Preparation & Coaching', desc: 'Attend integrated FMGE/NExT coaching classes provided alongside university curriculum from 1st year.' },
      { step: '04', title: 'Exam & Licensure', desc: 'Appear for the 300-mark computer-based exam in June or December. Score 150/300 to clear and practice in India.' },
    ],
    faqs: [
      { q: 'Is FMGE difficult to pass?', a: 'With structured preparation starting from year 1 of your MBBS abroad, passing FMGE/NExT on the first attempt is highly achievable.' },
      { q: 'What is NExT replacing FMGE?', a: 'NExT (National Exit Test) will serve as a common licensing exam for both domestic Indian medical graduates and foreign graduates.' },
    ],
  },
  nmat: {
    title: 'NMAT (National Medical Admission Test — Philippines)',
    subtitle: 'Entrance test guide for Indian students pursuing BS-MD (MBBS) in the Philippines.',
    overview: 'The National Medical Admission Test (NMAT) is a standardized entrance exam required for admission into all medical schools in the Philippines.',
    checklist: [
      { text: 'Bachelor of Science (BS) pre-medical degree completed or in final semester', default: true },
      { text: 'Minimum 50% aggregate in Physics, Chemistry, Biology in 12th', default: true },
      { text: 'Qualified NEET score', default: true },
      { text: 'Minimum percentile score as prescribed by the target Philippines university', default: true },
    ],
    roadmap: [
      { step: '01', title: 'BS Course Admission', desc: 'Enroll in the 1.5 to 2-year BS Pre-Medical course in Philippines.' },
      { step: '02', title: 'NMAT Registration', desc: 'Register online via CEM (Center for Educational Measurement) website.' },
      { step: '03', title: 'NMAT Exam', desc: 'Take the online computer-based exam testing Aptitude and Special Diagnostic Skills.' },
      { step: '04', title: 'MD Program Entry', desc: 'Submit NMAT percentile score for admission into 4-year MD (MBBS equivalent) course.' },
    ],
    faqs: [
      { q: 'What is the passing score for NMAT?', a: 'Universities set their own cut-offs ranging from 40th to 70th percentile.' },
      { q: 'Can I re-take NMAT if I get a low score?', a: 'Yes, NMAT is conducted twice a year and you can attempt it multiple times.' },
    ],
  },
};

export default function ExamDetail() {
  const { type } = useParams();
  const examKey = type === 'nmat' ? 'nmat' : 'fmge';
  const data = EXAM_DATA[examKey];

  const [checklistState, setChecklistState] = useState(
    data.checklist.map((c) => ({ ...c, checked: c.default }))
  );

  useSeo({
    title: `${data.title} — Guide & Roadmap | Medico Overseas`,
    description: data.subtitle,
  });

  const toggleCheck = (idx) => {
    setChecklistState((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, checked: !item.checked } : item))
    );
  };

  const eligibleCount = checklistState.filter((c) => c.checked).length;

  return (
    <div className="space-y-14 py-10">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-navy text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/30">
              Exam Roadmap & Guide
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold">{data.title}</h1>
            <p className="text-white/80 text-sm leading-relaxed">{data.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Overview & Interactive Checklist */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-navy flex items-center gap-2">
            <FiBookOpen className="text-coral" /> Overview
          </h2>
          <p className="text-sm text-ink-soft leading-relaxed">{data.overview}</p>

          <div className="bg-ivory p-6 rounded-2xl border border-line space-y-3">
            <h3 className="font-bold text-navy text-sm flex items-center gap-2">
              <FiAward className="text-teal" /> How Medico Overseas Prepares You
            </h3>
            <ul className="text-xs text-ink-soft space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-coral font-bold">•</span> University curricula strictly matched with NMC NExT syllabus.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral font-bold">•</span> Online prep materials & test series included from 1st year.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-coral font-bold">•</span> Indian faculty guest lectures & mock exams conducted annually.
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Eligibility Checklist */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-line shadow-lg space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-navy">Eligibility Checklist</h3>
            <span className="text-xs font-mono font-semibold px-3 py-1 bg-teal-soft text-teal rounded-full">
              {eligibleCount} / {checklistState.length} Met
            </span>
          </div>

          <div className="space-y-3">
            {checklistState.map((item, idx) => (
              <div
                key={idx}
                onClick={() => toggleCheck(idx)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                  item.checked
                    ? 'border-teal bg-teal-soft/30 text-navy'
                    : 'border-line bg-ivory text-ink-soft opacity-70'
                }`}
              >
                {item.checked ? (
                  <FiCheckCircle className="text-teal text-lg shrink-0 mt-0.5" />
                ) : (
                  <FiXCircle className="text-ink-soft text-lg shrink-0 mt-0.5" />
                )}
                <span className="text-xs font-medium leading-relaxed">{item.text}</span>
              </div>
            ))}
          </div>

          <Link
            to="/enquiry"
            className="w-full rounded-full bg-coral text-white font-medium py-3 text-xs flex items-center justify-center gap-2 hover:bg-coral-dark transition-colors shadow-md"
          >
            <span>Get Free Profile Evaluation</span>
            <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Dashed Timeline Exam Roadmap */}
      <section className="bg-white py-16 border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-coral font-mono">Step-by-Step Pathway</span>
            <h2 className="font-display text-3xl font-bold text-navy mt-1">Exam Journey Roadmap</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-6 left-12 right-12 h-0.5 journey-line-dashed z-0"></div>

            {data.roadmap.map((item) => (
              <div key={item.step} className="relative z-10 bg-ivory rounded-2xl p-6 border border-line">
                <div className="w-12 h-12 rounded-2xl bg-navy text-gold font-display font-bold text-lg flex items-center justify-center mb-4 shadow-md">
                  {item.step}
                </div>
                <h3 className="font-display font-bold text-navy text-base mb-2">{item.title}</h3>
                <p className="text-xs text-ink-soft leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-4">
        <h2 className="font-display text-2xl font-bold text-navy text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {data.faqs.map((faq, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-line">
              <h3 className="font-bold text-navy text-sm">{faq.q}</h3>
              <p className="text-xs text-ink-soft mt-1.5 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
