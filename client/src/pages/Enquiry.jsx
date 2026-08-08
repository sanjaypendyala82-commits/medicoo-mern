import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';
import { enquiryService, countryService } from '../services/endpoints';
import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

export default function Enquiry() {
  useSeo({
    title: 'Request Free Counselling — Medico Overseas',
    description: 'Submit your enquiry for MBBS abroad counselling and our team will contact you within 24 hours.',
  });

  const [countries, setCountries] = useState([]);
  const [submitState, setSubmitState] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const [searchParams] = useSearchParams();

  const prefilledCountry = searchParams.get('country') || '';
  const prefilledNeetScore = searchParams.get('neetScore') || '';

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    countryService
      .list({ limit: 50 })
      .then((res) => setCountries(res.data.countries || []))
      .catch(() => {});

    if (prefilledNeetScore) {
      setValue('neetScore', prefilledNeetScore);
    }
  }, [prefilledNeetScore, setValue]);

  const onSubmit = async (data) => {
    setSubmitState('submitting');
    setServerError('');
    try {
      await enquiryService.submit(data);
      setSubmitState('success');
      reset();
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.');
      setSubmitState('error');
    }
  };

  if (submitState === 'success') {
    return (
      <>
        <PageHero eyebrow="Enquiry Submitted" title="Thank You For Reaching Out!" />
        <div className="max-w-xl mx-auto px-4 py-16 text-center">
          <div className="p-8 rounded-3xl bg-[#E8F5E9] border border-[#2E7D32]/30 space-y-4 shadow-sm">
            <div className="w-14 h-14 rounded-full bg-[#2E7D32] text-white flex items-center justify-center mx-auto text-2xl">
              <FiCheckCircle size={32} />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#2E7D32]">Enquiry Received Successfully!</h2>
            <p className="text-xs text-[#1F2937] leading-relaxed">
              Your profile has been assigned to Senior Counsellor Dr. Ananya Reddy. Our team will contact you via your preferred contact method within 24 hours.
            </p>
          </div>
          <button
            onClick={() => setSubmitState('idle')}
            className="mt-6 text-xs font-bold text-[#E15B3F] hover:underline"
          >
            ← Submit Another Enquiry
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Free Counselling"
        title="Request Profile Evaluation"
        description="Tell us a little about your NEET score and destination preferences. A senior counsellor will prepare a customized dossier."
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Form Container per Table: #F5F7FA bg, shadow rgba(31,56,100,0.08) */}
        <div className="bg-[#F5F7FA] border border-[#E5E9F0] rounded-3xl p-6 sm:p-10 shadow-lg shadow-[#1F3864]/5">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Full Name *" error={errors.fullName}>
                <input
                  {...register('fullName', { required: 'Full name is required' })}
                  className="input"
                  placeholder="e.g. Rahul Sharma"
                />
              </Field>
              <Field label="Phone / Mobile Number *" error={errors.phone}>
                <input
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: { value: /^[+]?[\d\s-]{7,15}$/, message: 'Enter a valid phone number' },
                  })}
                  className="input"
                  placeholder="+91 98765 43210"
                />
              </Field>
            </div>

            <Field label="Email Address *" error={errors.email}>
              <input
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                })}
                className="input"
                placeholder="you@example.com"
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Interested Destination" error={errors.country}>
                <select {...register('country')} className="input" defaultValue={prefilledCountry}>
                  <option value="">Select a country...</option>
                  {countries.length > 0 ? (
                    countries.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))
                  ) : (
                    ['Russia', 'Georgia', 'Kyrgyzstan', 'Uzbekistan', 'Armenia', 'Vietnam'].map((c) => (
                      <option key={c} value={c}>MBBS in {c}</option>
                    ))
                  )}
                </select>
              </Field>
              <Field label="NEET Score (optional)" error={errors.neetScore}>
                <input
                  type="number"
                  {...register('neetScore', { min: { value: 0, message: 'Must be 0 or above' }, max: { value: 720, message: 'Max score is 720' } })}
                  className="input font-semibold"
                  placeholder="e.g. 185"
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Qualification / Class 12th PCB %">
                <input {...register('qualification')} className="input" placeholder="e.g. 78% in PCB" />
              </Field>
              <Field label="Preferred Contact Method">
                <select {...register('preferredContactMethod')} className="input">
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Phone">Phone Call</option>
                  <option value="Email">Email</option>
                </select>
              </Field>
            </div>

            <Field label="Message / Specific Questions (optional)">
              <textarea {...register('message')} rows={3} className="input" placeholder="Ask about fees, hostel, Indian mess, or university seats..." />
            </Field>

            {/* Error Message per Table: #FDECEA bg, #C0392B text */}
            {submitState === 'error' && (
              <div className="p-4 rounded-2xl bg-[#FDECEA] border border-[#C0392B]/30 text-[#C0392B] text-xs flex items-center gap-2" role="alert">
                <FiAlertCircle size={16} className="shrink-0" />
                <span>{serverError}</span>
              </div>
            )}

            {/* Form Submit Button per Table: #E15B3F bg, #FFFFFF text */}
            <button
              type="submit"
              disabled={submitState === 'submitting'}
              className="w-full rounded-full bg-[#E15B3F] text-white font-bold py-3.5 hover:bg-[#C9472E] transition-all shadow-md hover:shadow-lg disabled:opacity-60 text-sm"
            >
              {submitState === 'submitting' ? 'Submitting Dossier…' : 'Submit Counselling Request'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="block text-xs font-bold text-[#1F3864] mb-1.5">{label}</span>
      {children}
      {error && <span className="block text-xs text-[#C0392B] mt-1 font-medium">{error.message}</span>}
    </label>
  );
}
