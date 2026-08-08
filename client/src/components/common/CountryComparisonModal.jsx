import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiX, FiCheck, FiSliders } from 'react-icons/fi';

const COMPARISON_DATA = [
  {
    country: 'Russia',
    fee: '$3,000 – $6,000 / yr',
    duration: '6 Years',
    recognition: 'NMC, WHO, ECFMG, FAIMER',
    medium: '100% English',
    livingCost: '$150 – $250 / mo',
    hostel: 'On-campus, Indian Mess',
    neet: 'Qualified (117+)',
    visa: '100% Approval Rate',
  },
  {
    country: 'Georgia',
    fee: '$4,500 – $7,500 / yr',
    duration: '6 Years',
    recognition: 'NMC, WHO, WFME, ECFMG',
    medium: '100% English',
    livingCost: '$200 – $300 / mo',
    hostel: 'Private & University Hostels',
    neet: 'Qualified (130+)',
    visa: 'Simple Documentation',
  },
  {
    country: 'Kyrgyzstan',
    fee: '$2,800 – $4,000 / yr',
    duration: '5 Years',
    recognition: 'NMC, WHO, FAIMER',
    medium: '100% English',
    livingCost: '$100 – $150 / mo',
    hostel: 'Campus Hostel + Indian Cook',
    neet: 'Qualified (117+)',
    visa: 'Fast Processing',
  },
  {
    country: 'Uzbekistan',
    fee: '$3,000 – $4,200 / yr',
    duration: '5.5 Years',
    recognition: 'NMC, WHO, Ministry Validated',
    medium: '100% English',
    livingCost: '$120 – $180 / mo',
    hostel: 'Modern Campus Dorms',
    neet: 'Qualified (117+)',
    visa: 'Direct University Visa',
  },
  {
    country: 'Armenia',
    fee: '$3,500 – $5,000 / yr',
    duration: '6 Years',
    recognition: 'NMC, WHO, ECFMG',
    medium: '100% English',
    livingCost: '$150 – $220 / mo',
    hostel: 'Fully Furnished Hostels',
    neet: 'Qualified (125+)',
    visa: 'Guaranteed Approval',
  },
  {
    country: 'Vietnam',
    fee: '$4,000 – $5,500 / yr',
    duration: '6 Years',
    recognition: 'NMC, WHO Approved',
    medium: '100% English',
    livingCost: '$150 – $200 / mo',
    hostel: 'Air-Conditioned Dorms',
    neet: 'Qualified (117+)',
    visa: 'Express Visa Support',
  },
];

const METRICS = [
  { key: 'fee', label: 'Average Tuition Fee' },
  { key: 'duration', label: 'Course Duration' },
  { key: 'recognition', label: 'Accreditation' },
  { key: 'medium', label: 'Teaching Medium' },
  { key: 'livingCost', label: 'Living Expenses' },
  { key: 'hostel', label: 'Hostel & Food' },
  { key: 'neet', label: 'NEET Requirement' },
  { key: 'visa', label: 'Visa Support' },
];

export default function CountryComparisonModal({ isOpen, onClose }) {
  const [selected, setSelected] = useState(['Russia', 'Georgia', 'Kyrgyzstan']);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const toggleCountry = (name) => {
    if (selected.includes(name)) {
      if (selected.length > 1) setSelected(selected.filter((c) => c !== name));
    } else {
      if (selected.length < 3) setSelected([...selected, name]);
    }
  };

  const selectedData = selected.map((name) => COMPARISON_DATA.find((c) => c.country === name));

  const handleApply = (country) => {
    onClose();
    navigate(`/enquiry?country=${encodeURIComponent(country)}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-4xl shadow-2xl relative max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ivory text-ink flex items-center justify-center hover:bg-line transition-colors"
        >
          <FiX size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-teal-soft text-teal flex items-center justify-center">
            <FiSliders size={22} />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-navy">Country Comparison Tool</h3>
            <p className="text-xs text-ink-soft">Select up to 3 countries for a side-by-side comparison</p>
          </div>
        </div>

        {/* Country selector chips */}
        <div className="flex flex-wrap gap-2 mb-6 p-3 bg-ivory rounded-2xl border border-line">
          {COMPARISON_DATA.map((item) => {
            const isSelected = selected.includes(item.country);
            return (
              <button
                key={item.country}
                onClick={() => toggleCountry(item.country)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-white text-ink-soft border border-line hover:border-navy'
                }`}
              >
                {isSelected && <FiCheck className="text-coral" />}
                {item.country}
              </button>
            );
          })}
        </div>

        {/* Comparison table */}
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-navy text-white text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold w-1/4">Criteria</th>
                {selectedData.map((d) => (
                  <th key={d.country} className="p-4 font-semibold text-center w-1/4 border-l border-white/10">
                    <span className="text-base font-display normal-case font-bold text-gold">{d.country}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {METRICS.map((metric, idx) => (
                <tr key={metric.key} className={idx % 2 === 0 ? 'bg-white' : 'bg-ivory/50'}>
                  <td className="p-4 font-medium text-navy border-t border-line text-xs">{metric.label}</td>
                  {selectedData.map((d) => (
                    <td key={d.country} className="p-4 text-center border-t border-l border-line text-xs text-ink-soft">
                      {d[metric.key]}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-4 border-t border-line"></td>
                {selectedData.map((d) => (
                  <td key={d.country} className="p-4 text-center border-t border-l border-line">
                    <button
                      onClick={() => handleApply(d.country)}
                      className="w-full rounded-full bg-coral text-white text-xs font-medium py-2.5 px-3 hover:bg-coral-dark transition-colors shadow-sm"
                    >
                      Enquire {d.country}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
