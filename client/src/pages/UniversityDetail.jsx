import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import { universityService } from '../services/endpoints';
import { Spinner, ErrorState } from '../components/common/States';

const SECTIONS = [
  ['description', 'Overview'],
  ['eligibility', 'Eligibility'],
  ['admissionProcess', 'Admission Process'],
  ['clinicalTrainingInfo', 'Clinical / Hospital Training'],
];

export default function UniversityDetail() {
  const { slug } = useParams();
  const [university, setUniversity] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
    universityService
      .getBySlug(slug)
      .then((res) => {
        setUniversity(res.data.university);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, [slug]);

  useSeo({
    title: university?.seo?.title || university?.name,
    description: university?.seo?.description || university?.description,
  });

  if (status === 'loading') return <Spinner className="py-32" />;
  if (status === 'error' || !university) return <ErrorState message="University not found." />;

  return (
    <>
      <section className="bg-white border-b border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <span className="text-xs font-medium tracking-wide uppercase text-oxblood font-mono">
            {university.country?.name} · {university.city}
          </span>
          <h1 className="font-display text-4xl font-semibold text-ink mt-2">{university.name}</h1>
          {university.ranking && <p className="text-sm text-ink-soft mt-2">Ranking: {university.ranking}</p>}
          <Link
            to="/enquiry"
            className="inline-flex mt-6 rounded-full bg-oxblood text-paper font-medium px-6 py-3 hover:bg-oxblood-dark transition-colors"
          >
            Enquire About {university.name}
          </Link>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          {SECTIONS.filter(([key]) => university[key]).map(([key, label]) => (
            <div key={key}>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">{label}</h2>
              <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">{university[key]}</p>
            </div>
          ))}

          {university.courses?.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-ink mb-3">Courses</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {university.courses.map((c, i) => (
                  <div key={i} className="border border-line rounded-xl p-4 bg-white">
                    <p className="font-medium text-ink text-sm">{c.name}</p>
                    <p className="text-xs text-ink-soft mt-1 font-mono">
                      {c.durationYears} years · {c.medium}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {university.facilities?.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-ink mb-3">Facilities</h2>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink-soft">
                {university.facilities.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-gold mt-0.5">—</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {university.faqs?.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-ink mb-3">FAQs</h2>
              <div className="space-y-3">
                {university.faqs.map((f, i) => (
                  <div key={i} className="border border-line rounded-xl p-4">
                    <p className="font-medium text-ink text-sm">{f.question}</p>
                    <p className="text-sm text-ink-soft mt-1">{f.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="space-y-6">
          {university.tuitionFee?.amount && (
            <div className="rounded-2xl border border-line p-5 bg-white">
              <h3 className="font-display font-semibold text-ink mb-2">Tuition Fee</h3>
              <p className="text-2xl font-semibold text-oxblood font-mono">
                {university.tuitionFee.currency} {university.tuitionFee.amount.toLocaleString()}
              </p>
              <p className="text-xs text-ink-soft mt-1">{university.tuitionFee.period}</p>
              {university.tuitionFee.note && <p className="text-xs text-ink-soft mt-2">{university.tuitionFee.note}</p>}
            </div>
          )}

          {university.hostelFee?.amount && (
            <div className="rounded-2xl border border-line p-5 bg-white">
              <h3 className="font-display font-semibold text-ink mb-2">Hostel Fee</h3>
              <p className="text-xl font-semibold text-ink font-mono">
                {university.hostelFee.currency} {university.hostelFee.amount.toLocaleString()}
              </p>
              <p className="text-xs text-ink-soft mt-1">{university.hostelFee.period}</p>
            </div>
          )}

          {university.recognition?.length > 0 && (
            <div className="rounded-2xl border border-line p-5 bg-white">
              <h3 className="font-display font-semibold text-ink mb-2">Recognition</h3>
              <ul className="text-sm text-ink-soft space-y-1">
                {university.recognition.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
