import { FiShield, FiCheckSquare, FiUserCheck, FiHeart } from 'react-icons/fi';

const FEATURES = [
  {
    icon: FiShield,
    title: '100% NMC & WHO Recognized',
    desc: 'We only partner with top government medical universities fully eligible for FMGE / NExT exams and USMLE.',
  },
  {
    icon: FiCheckSquare,
    title: 'Direct University Admissions',
    desc: 'No capitation fee or donation required. Tuition fees are paid directly to the university account.',
  },
  {
    icon: FiUserCheck,
    title: 'On-Ground Indian Support',
    desc: 'Dedicated Medico Overseas student coordinators stationed at university campuses for 24/7 assistance.',
  },
  {
    icon: FiHeart,
    title: 'Indian Mess & Accommodation',
    desc: 'Separate secure hostels for boys and girls with 100% pure Indian veg & non-veg mess facilities.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-white border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-coral font-mono">Our Pillars of Trust</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mt-1">Why Parents & Students Choose Us</h2>
          <p className="text-sm text-ink-soft mt-2">Professional, transparent, and parent-reassuring guidance every step of the way.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-6 rounded-3xl bg-ivory border border-line hover:border-coral transition-colors space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-coral/10 text-coral flex items-center justify-center">
                  <Icon size={24} />
                </div>
                <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                <p className="text-xs text-ink-soft leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
