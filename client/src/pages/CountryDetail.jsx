import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import { countryService } from '../services/endpoints';
import { Spinner, ErrorState } from '../components/common/States';

const SECTIONS = [
  ['whyStudyHere', 'Why Study Here'],
  ['eligibility', 'Eligibility'],
  ['admissionRequirements', 'Admission Requirements'],
  ['admissionProcess', 'Admission Process'],
  ['hostelInfo', 'Hostel & Accommodation'],
  ['food', 'Food'],
  ['climate', 'Climate'],
  ['livingExpenses', 'Living Expenses'],
  ['visaInfo', 'Visa Information'],
  ['fmgeNextInfo', 'FMGE / NExT Information'],
];

export default function CountryDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
    countryService.getBySlug(slug).then((res) => {
      setData(res.data);
      setStatus('success');
    }).catch(() => setStatus('error'));
  }, [slug]);

  useSeo({
    title: data?.country?.seo?.title || data?.country?.name,
    description: data?.country?.seo?.description || data?.country?.overview,
  });

  if (status === 'loading') return <Spinner className="py-32" />;
  if (status === 'error' || !data) return <ErrorState message="Country not found." />;

  const { country, universities } = data;

  return (
    <>
      <section className="bg-white border-b border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <span className="text-xs font-medium tracking-wide uppercase text-oxblood">MBBS Abroad</span>
          <h1 className="font-display text-4xl font-semibold text-ink mt-2">{country.name}</h1>
          <p className="text-ink-soft mt-4 leading-relaxed max-w-2xl">{country.overview}</p>
          <Link to="/enquiry" className="inline-flex mt-6 rounded-full bg-oxblood text-paper font-medium px-6 py-3 hover:bg-oxblood-dark transition-colors">
            Enquire About {country.name}
          </Link>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          {SECTIONS.filter(([key]) => country[key]).map(([key, label]) => (
            <div key={key}>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">{label}</h2>
              <p className="text-sm text-ink-soft leading-relaxed whitespace-pre-line">{country[key]}</p>
            </div>
          ))}

          {country.faqs?.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-ink mb-3">FAQs</h2>
              <div className="space-y-3">
                {country.faqs.map((f, i) => (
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
          {country.tuitionFeeRange && (
            <div className="rounded-2xl border border-line p-5 bg-white">
              <h3 className="font-display font-semibold text-ink mb-2">Tuition Fee Range</h3>
              <p className="text-2xl font-semibold text-oxblood">
                {country.tuitionFeeRange.currency} {country.tuitionFeeRange.min?.toLocaleString()}–{country.tuitionFeeRange.max?.toLocaleString()}
              </p>
              {country.tuitionFeeRange.note && <p className="text-xs text-ink-soft mt-1">{country.tuitionFeeRange.note}</p>}
            </div>
          )}

          {universities?.length > 0 && (
            <div className="rounded-2xl border border-line p-5 bg-white">
              <h3 className="font-display font-semibold text-ink mb-3">Universities in {country.name}</h3>
              <ul className="space-y-2">
                {universities.map((u) => (
                  <li key={u._id}>
                    <Link to={`/universities/${u.slug}`} className="text-sm text-oxblood hover:underline">{u.name}</Link>
                    <span className="text-xs text-ink-soft block">{u.city}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
