import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';

const DESTINATIONS = [
  {
    name: 'Russia',
    slug: 'russia',
    fee: '$3,000 – $6,000 / Year',
    duration: '6 Years',
    image: 'https://images.unsplash.com/photo-1513326718677-b964603b136d?w=600',
    highlights: ['Top Government Universities', 'FMGE High Passing Rate', 'Indian Hostels & Mess'],
  },
  {
    name: 'Georgia',
    slug: 'georgia',
    fee: '$4,500 – $7,500 / Year',
    duration: '6 Years',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600',
    highlights: ['European Standard Education', '100% English Medium', 'Safety Ranked #1 in Europe'],
  },
  {
    name: 'Kyrgyzstan',
    slug: 'kyrgyzstan',
    fee: '$2,800 – $4,000 / Year',
    duration: '5 Years',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600',
    highlights: ['Most Budget-Friendly MBBS', '5-Year Course Duration', 'Direct University Admission'],
  },
  {
    name: 'Uzbekistan',
    slug: 'uzbekistan',
    fee: '$3,000 – $4,200 / Year',
    duration: '5.5 Years',
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=600',
    highlights: ['State Medical Institutes', 'Close Proximity to India', 'Modern Clinical Labs'],
  },
  {
    name: 'Armenia',
    slug: 'armenia',
    fee: '$3,500 – $5,000 / Year',
    duration: '6 Years',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=600',
    highlights: ['High Quality Education', 'Easy Visa Approval', 'Affordable Living Expenses'],
  },
  {
    name: 'Vietnam',
    slug: 'vietnam',
    fee: '$4,000 – $5,500 / Year',
    duration: '6 Years',
    image: 'https://images.unsplash.com/photo-1509030450996-93f2e3d84074?w=600',
    highlights: ['Emerging Medical Hub', 'English Medium Curriculum', 'Tropical Climate'],
  },
];

export default function PopularDestinations() {
  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-coral font-mono">
              Top 6 Destinations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy mt-1">
              Explore Popular MBBS Countries
            </h2>
            <p className="text-sm text-ink-soft mt-2 max-w-xl">
              All destination universities recommended by Medico Overseas are 100% recognized by NMC (India) and WHO.
            </p>
          </div>
          <Link
            to="/countries"
            className="inline-flex items-center gap-2 text-sm font-semibold text-coral hover:text-coral-dark transition-colors"
          >
            <span>View All Destinations</span> <FiArrowRight />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DESTINATIONS.map((item) => (
            <div
              key={item.slug}
              className="bg-white rounded-3xl overflow-hidden border border-line shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="h-48 relative overflow-hidden bg-navy">
                  <img
                    src={item.image}
                    alt={`MBBS in ${item.name}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-teal text-white px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                      <FiCheckCircle size={10} /> NMC & WHO Recognized
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-navy/80 backdrop-blur-md rounded-2xl p-2.5 text-white flex justify-between items-center text-xs">
                    <span className="font-mono text-gold font-semibold">{item.fee}</span>
                    <span className="text-[11px] text-white/80">{item.duration}</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="font-display text-2xl font-bold text-navy">MBBS in {item.name}</h3>

                  <ul className="space-y-2 text-xs text-ink-soft">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-coral"></span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  to={`/countries/${item.slug}`}
                  className="w-full rounded-full bg-navy text-white text-xs font-semibold py-3 px-4 flex items-center justify-center gap-2 hover:bg-coral transition-colors"
                >
                  <span>Explore {item.name} Universities</span>
                  <FiArrowRight />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
