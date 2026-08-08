import useSeo from '../hooks/useSeo';
import Hero from '../components/home/Hero';
import StatsBand from '../components/home/StatsBand';
import PopularDestinations from '../components/home/PopularDestinations';
import WhyChooseUs from '../components/home/WhyChooseUs';
import AdmissionProcessPreview from '../components/home/AdmissionProcessPreview';
import TestimonialsPreview from '../components/home/TestimonialsPreview';
import { BlogPreview, FaqPreview } from '../components/home/BlogFaqPreview';
import ContactCta from '../components/home/ContactCta';

export default function Home() {
  useSeo({
    title: 'MBBS Abroad Consultancy',
    description:
      'Sarathi Overseas guides students through MBBS admissions abroad — countries, universities, eligibility, fees, visa and FMGE/NExT guidance.',
  });

  return (
    <>
      <Hero />
      <StatsBand />
      <PopularDestinations />
      <WhyChooseUs />
      <AdmissionProcessPreview />
      <TestimonialsPreview />
      <BlogPreview />
      <FaqPreview />
      <ContactCta />
    </>
  );
}
