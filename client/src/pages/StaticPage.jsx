import { useLocation, Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';

// Centralized editorial content. In production this would be admin-editable
// via the CMS (per the CMS module requirements) rather than hardcoded —
// this static version ships real, non-placeholder copy the admin can later
// move into the Settings/Page-content collection.
const CONTENT = {
  '/about': {
    eyebrow: 'About Us',
    title: 'Guiding students to the right medical career abroad',
    description: 'Sarathi Overseas was founded to bring honesty and structure to MBBS-abroad counselling.',
    sections: [
      ['Our Mission', 'We help students and families make an informed choice about studying MBBS abroad — one grounded in eligibility, recognition, and realistic career outcomes, not just admission speed.'],
      ['How We Work', 'Every student begins with a free profile evaluation. From there, our counsellors shortlist universities based on your NEET score, budget, and long-term licensing goals (including FMGE/NExT readiness), and support you through document verification, application, visa filing, and travel.'],
      ['Our Commitment', 'We only recommend universities we can verify are recognized by the relevant medical councils. Where information is time-sensitive or subject to change, we tell you plainly rather than guessing.'],
    ],
  },
  '/fmge': {
    eyebrow: 'Licensing Exam',
    title: 'FMGE — Foreign Medical Graduate Examination',
    description: 'What FMGE is, who needs it, and how to prepare — kept current through our admin team.',
    sections: [
      ['What is FMGE', 'The Foreign Medical Graduate Examination (FMGE) is the licensing exam Indian nationals who complete their medical degree abroad must clear to practice medicine in India.'],
      ['Who Needs FMGE', 'Any Indian citizen who completed MBBS (or an equivalent primary medical qualification) outside India generally needs to clear FMGE before registering to practice in India. Specific eligibility rules can change — always confirm current requirements with the National Medical Commission (NMC) directly.'],
      ['Exam Structure', 'FMGE covers the full MBBS curriculum, including pre-clinical, para-clinical, and clinical subjects, in a computer-based, objective format.'],
      ['Preparation Strategy', 'Students who succeed typically begin FMGE-focused revision during their clinical years abroad, use standardized Indian question banks, and take regular mock tests rather than cramming after graduation.'],
    ],
    note: 'Exam dates, passing criteria, and registration steps change periodically. For current official information, always check the National Board of Examinations (NBE) website. Our counsellors update this page as official information changes.',
  },
  '/next': {
    eyebrow: 'Licensing Exam',
    title: 'NExT / NMAT — What Students Should Know',
    description: 'The National Exit Test is planned to eventually replace FMGE — here is what is confirmed versus still evolving.',
    sections: [
      ['Purpose', 'The National Exit Test (NExT) is being developed by the National Medical Commission as a unified licensing exam intended to eventually serve as both the final-year MBBS exam for Indian graduates and the licensing exam for foreign medical graduates, replacing FMGE.'],
      ['Current Status', 'Implementation timelines for NExT have shifted multiple times. Students should not assume any specific rollout date without checking official NMC notifications, as this directly affects which exam applies to their graduating batch.'],
      ['Preparation Guidance', 'Because NExT is designed to test clinical competency more directly, building strong clinical exposure during your MBBS — not just theoretical revision — is a sound preparation strategy regardless of which exam ultimately applies to you.'],
    ],
    note: 'We deliberately avoid stating specific NExT implementation dates here, since these have changed before. Confirm current status with the NMC before making decisions based on this exam.',
  },
  '/eligibility': {
    eyebrow: 'Admissions',
    title: 'Eligibility for MBBS Abroad',
    description: 'General eligibility criteria most destinations share — specifics vary by country and university.',
    sections: [
      ['Academic Requirement', 'Most destinations require you to have completed 10+2 with Physics, Chemistry, and Biology, typically with a minimum aggregate percentage set by the destination country\u2019s regulations.'],
      ['NEET Requirement', 'Indian students generally must have a qualifying NEET score to be eligible for MBBS abroad, in line with National Medical Commission regulations for Indian nationals.'],
      ['Age Requirement', 'Many countries and the NMC set a minimum age (commonly 17 years by December 31st of the admission year) for MBBS admission.'],
    ],
    note: 'Eligibility criteria differ by country and are subject to regulatory updates. Confirm current criteria with our counsellors for your specific target country.',
  },
  '/fees': {
    eyebrow: 'Admissions',
    title: 'Fees & Cost of Studying MBBS Abroad',
    description: 'Tuition varies widely by country and university — see individual country and university pages for current ranges.',
    sections: [
      ['What\u2019s Included', 'Tuition fees typically cover academic instruction only. Hostel, food, health insurance, and living expenses are usually billed separately.'],
      ['What Affects Cost', 'Cost is driven mainly by country, university ranking/recognition, and whether you choose university-managed or private hostel accommodation.'],
      ['Getting an Accurate Estimate', 'Because fees change and vary by intake year, always confirm current tuition and hostel fees for your shortlisted university with our counsellors before budgeting.'],
    ],
  },
  '/visa-guidance': {
    eyebrow: 'Admissions',
    title: 'Visa Guidance',
    description: 'What the student visa process generally involves — specifics depend on your destination country.',
    sections: [
      ['General Process', 'After receiving your university admission letter, we help you compile the required documents (admission letter, academic transcripts, passport, financial proof, and medical clearance) for a student visa application at the relevant embassy or consulate.'],
      ['Typical Timeline', 'Visa processing timelines vary by country and embassy workload — we recommend starting the process as soon as your admission letter is confirmed.'],
      ['Our Support', 'Our team helps you prepare documentation, book embassy appointments, and prepare for visa interviews where applicable.'],
    ],
  },
  '/privacy-policy': {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    sections: [
      ['Information We Collect', 'We collect the information you provide through our enquiry and contact forms, including your name, contact details, academic background, and any messages you send us.'],
      ['How We Use It', 'We use your information to respond to your enquiry, provide counselling services, and — with your consent — share relevant updates about study destinations and admissions.'],
      ['Data Sharing', 'We do not sell your personal information. We may share necessary details with partner universities only as part of processing your application, and only with your knowledge.'],
    ],
  },
  '/terms': {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    sections: [
      ['Use of This Website', 'This website is provided for informational purposes to help you evaluate MBBS-abroad options. Content is reviewed periodically but should not be treated as a substitute for official university or regulatory sources.'],
      ['Counselling Services', 'Our counselling services are advisory. Final admission decisions rest with the respective universities, and licensing eligibility (FMGE/NExT) is determined by the National Medical Commission.'],
    ],
  },
  '/disclaimer': {
    eyebrow: 'Legal',
    title: 'Disclaimer',
    sections: [
      ['No Guarantee of Admission', 'While we support your application at every step, admission decisions are made solely by the respective universities.'],
      ['Regulatory Information', 'Information about FMGE, NExT, NEET, and visa requirements reflects our understanding at the time of publishing and is subject to change by the relevant government and regulatory bodies. Always verify time-sensitive regulatory details with official sources (NMC, NBE, embassy websites) before making decisions.'],
    ],
  },
};

export default function StaticPage() {
  const { pathname } = useLocation();
  const page = CONTENT[pathname];

  useSeo({ title: page?.title, description: page?.description });

  if (!page) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-ink-soft">This page is being prepared.</p>
      </div>
    );
  }

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {page.sections.map(([heading, body]) => (
          <div key={heading}>
            <h2 className="font-display text-xl font-semibold text-ink mb-2">{heading}</h2>
            <p className="text-sm text-ink-soft leading-relaxed">{body}</p>
          </div>
        ))}

        {page.note && (
          <div className="rounded-xl border border-gold/40 bg-gold-soft/40 p-5 text-sm text-ink-soft">
            <strong className="text-ink block mb-1">A note on this information</strong>
            {page.note}
          </div>
        )}

        <div className="pt-4">
          <Link to="/enquiry" className="inline-flex rounded-full bg-oxblood text-paper font-medium px-6 py-3 hover:bg-oxblood-dark transition-colors">
            Talk to a Counsellor
          </Link>
        </div>
      </div>
    </>
  );
}
