import { useState } from 'react';
import { useForm } from 'react-hook-form';
import useSeo from '../hooks/useSeo';
import PageHero from '../components/common/PageHero';
import { contactService } from '../services/endpoints';
import { FiPhone, FiMail, FiMapPin, FiClock, FiCheckCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  useSeo({ title: 'Contact Us — Medico Overseas', description: 'Speak with senior medical counsellors at Medico Overseas.' });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  const [result, setResult] = useState(null);

  const onSubmit = async (data) => {
    setResult(null);
    try {
      await contactService.submit(data);
      setResult({
        ok: true,
        message: 'Thank you! Your message has been assigned to Senior Counsellor Dr. Ananya Reddy. Our team will reach out to you within 24 hours.',
      });
      reset();
    } catch (err) {
      setResult({ ok: false, message: err.message });
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Talk However You Like"
        title="Contact Medico Overseas"
        description="Choose your preferred way to connect with our senior MBBS abroad counsellors."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* 3 Contact Mode Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <a
            href="https://wa.me/919876543210?text=Hi%20Medico%20Overseas!%20I%20want%20to%20speak%20with%20a%20counsellor."
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-3xl bg-[#25D366]/10 border border-[#25D366]/30 hover:shadow-lg transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#25D366] text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FaWhatsapp size={24} />
            </div>
            <h3 className="font-display font-bold text-navy text-lg">Instant WhatsApp Chat</h3>
            <p className="text-xs text-ink-soft mt-1">Get immediate answers regarding fees, eligibility & university seats.</p>
            <span className="inline-block text-xs font-semibold text-[#1EBE57] mt-4">Start Chatting Now →</span>
          </a>

          <a
            href="tel:+919876543210"
            className="p-6 rounded-3xl bg-navy/5 border border-navy/20 hover:shadow-lg transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-navy text-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FiPhone size={22} />
            </div>
            <h3 className="font-display font-bold text-navy text-lg">Direct Phone Call</h3>
            <p className="text-xs text-ink-soft mt-1">Speak directly with senior admission advisors on call.</p>
            <span className="inline-block text-xs font-semibold text-navy mt-4">+91 98765 43210 →</span>
          </a>

          <div className="p-6 rounded-3xl bg-coral/10 border border-coral/20">
            <div className="w-12 h-12 rounded-2xl bg-coral text-white flex items-center justify-center mb-4">
              <FiMail size={22} />
            </div>
            <h3 className="font-display font-bold text-navy text-lg">Send An Enquiry</h3>
            <p className="text-xs text-ink-soft mt-1">Fill the form below and our team will prepare a customized dossier.</p>
            <span className="inline-block text-xs font-semibold text-coral mt-4">Response within 24 Hrs ✓</span>
          </div>
        </div>

        {/* Contact Form & Office Info */}
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-line space-y-4">
              <h3 className="font-display font-bold text-navy text-lg">Head Office & Branch Info</h3>
              <div className="flex items-start gap-3">
                <FiMapPin className="text-coral mt-1 shrink-0" />
                <div>
                  <p className="font-bold text-navy text-sm">Guntur Head Office</p>
                  <p className="text-xs text-ink-soft">Medico Overseas Tower, MG Road, Guntur, AP, India</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FiClock className="text-coral mt-1 shrink-0" />
                <div>
                  <p className="font-bold text-navy text-sm">Working Hours</p>
                  <p className="text-xs text-ink-soft">Mon – Sat: 9:30 AM – 7:00 PM (IST)</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-line h-64 shadow-sm">
              <iframe
                title="Medico Overseas Office Location"
                className="w-full h-full border-0"
                loading="lazy"
                src="https://www.google.com/maps?q=Guntur,Andhra+Pradesh&output=embed"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-3 space-y-4 bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-display font-bold text-navy text-xl">Submit Your Message</h3>
            <div>
              <label className="text-sm font-medium text-navy block mb-1.5">Full Name</label>
              <input className="input" placeholder="e.g. Rahul Sharma" {...register('name', { required: 'Name is required' })} />
              {errors.name && <p className="text-xs text-coral mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-navy block mb-1.5">Email Address</label>
              <input type="email" className="input" placeholder="e.g. rahul@gmail.com" {...register('email', { required: 'Email is required' })} />
              {errors.email && <p className="text-xs text-coral mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-navy block mb-1.5">Mobile Number</label>
              <input className="input" placeholder="e.g. +91 9876543210" {...register('phone')} />
            </div>
            <div>
              <label className="text-sm font-medium text-navy block mb-1.5">Message / Question</label>
              <textarea rows={4} className="input" placeholder="Ask about fees, eligibility, or universities..." {...register('message', { required: 'Message is required' })} />
              {errors.message && <p className="text-xs text-coral mt-1">{errors.message.message}</p>}
            </div>

            {result && (
              <div className={`p-4 rounded-2xl border text-sm flex items-start gap-2.5 ${result.ok ? 'bg-teal-soft border-teal/40 text-navy' : 'bg-red-50 border-red-200 text-coral'}`}>
                {result.ok && <FiCheckCircle className="text-teal text-lg shrink-0 mt-0.5" />}
                <p>{result.message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-full bg-coral text-white font-semibold py-3.5 text-sm hover:bg-coral-dark transition-colors shadow-md disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting…' : 'Send Message To Counsellor'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
