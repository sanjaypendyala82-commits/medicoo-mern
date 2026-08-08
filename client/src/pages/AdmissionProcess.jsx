import { Link } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import useSeo from '../hooks/useSeo';

const STEPS = [
  { title: 'Student Enquiry', description: 'Share your academic background, budget, and target countries with us — takes under 5 minutes.' },
  { title: 'Profile Evaluation', description: 'Our counsellors assess your NEET score and 10+2 marks against eligibility norms for each destination.' },
  { title: 'University Selection', description: 'We shortlist recognized universities matched to your budget, and long-term FMGE/NExT readiness.' },
  { title: 'Document Verification', description: 'Every transcript, certificate, and ID is checked against the university\u2019s exact requirements before submission.' },
  { title: 'Application', description: 'We submit your application on your behalf and track it through to a decision.' },
  { title: 'Admission Confirmation', description: 'You receive your official letter of admission directly from the university.' },
  { title: 'Visa Processing', description: 'We prepare your documentation, book embassy appointments, and coach you for the visa interview.' },
  { title: 'Travel Preparation', description: 'Flight booking guidance, accommodation confirmation, and a pre-departure briefing on what to pack and expect.' },
  { title: 'University Joining', description: 'Arrival support, orientation guidance, and a direct line to your counsellor through your first semester.' },
];

export default function AdmissionProcess() {
  useSeo({
    title: 'Admission Process',
    description: 'The nine-step admission process for MBBS abroad, from first enquiry to university joining.',
  });

  return (
    <>
      <PageHero
        eyebrow="How It Works"
        title="Nine steps, one point of contact"
        description="Every student follows the same guided path — no step skipped, nothing left to guesswork."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ol className="relative">
          {/* The route line — signature element, the guide's path */}
          <div
            className="absolute left-[27px] top-3 bottom-3 w-px hidden sm:block"
            style={{ backgroundImage: 'repeating-linear-gradient(to bottom, var(--color-gold) 0 6px, transparent 6px 14px)' }}
            aria-hidden="true"
          />
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative flex gap-6 sm:gap-8 pb-12 last:pb-0">
              <div className="shrink-0 w-14 h-14 rounded-full bg-white border-2 border-oxblood flex items-center justify-center font-display text-lg font-semibold text-oxblood z-10">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="pt-2">
                <h2 className="font-display text-xl font-semibold text-ink">{step.title}</h2>
                <p className="text-sm text-ink-soft mt-1.5 leading-relaxed max-w-xl">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 rounded-2xl bg-oxblood text-paper p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="font-display text-lg">Ready to begin step one?</p>
            <p className="text-sm text-paper/80 mt-1">Your free profile evaluation takes less than a day.</p>
          </div>
          <Link to="/enquiry" className="inline-flex rounded-full bg-paper text-oxblood font-medium px-6 py-3 whitespace-nowrap hover:bg-gold-soft transition-colors">
            Start My Enquiry
          </Link>
        </div>
      </div>
    </>
  );
}
