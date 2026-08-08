export default function StatsBand() {
  const STATS = [
    { value: '12+', label: 'Years of Excellence' },
    { value: '8,500+', label: 'Students Enrolled' },
    { value: '30+', label: 'NMC Recognized Universities' },
    { value: '100%', label: 'Visa Success Rate' },
  ];

  return (
    <section className="bg-navy text-white py-8 border-b border-navy-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((s) => (
            <div key={s.label} className="p-3">
              <p className="font-display text-3xl sm:text-4xl font-bold text-gold font-mono">{s.value}</p>
              <p className="text-xs text-white/80 mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
