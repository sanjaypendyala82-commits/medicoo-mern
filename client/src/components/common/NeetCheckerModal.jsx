import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiXCircle, FiX, FiAward } from 'react-icons/fi';

const DESTINATIONS_ELIGIBILITY = [
  { country: 'Russia', minScore: 117, fees: '$3,000–$6,000/yr', nmc: true, medium: '100% English' },
  { country: 'Georgia', minScore: 130, fees: '$4,500–$7,500/yr', nmc: true, medium: '100% English' },
  { country: 'Kyrgyzstan', minScore: 117, fees: '$2,800–$4,000/yr', nmc: true, medium: '100% English' },
  { country: 'Uzbekistan', minScore: 117, fees: '$3,000–$4,200/yr', nmc: true, medium: '100% English' },
  { country: 'Armenia', minScore: 125, fees: '$3,500–$5,000/yr', nmc: true, medium: '100% English' },
  { country: 'Vietnam', minScore: 117, fees: '$4,000–$5,500/yr', nmc: true, medium: '100% English' },
];

export default function NeetCheckerModal({ isOpen, onClose }) {
  const [score, setScore] = useState('');
  const [category, setCategory] = useState('General');
  const [evaluated, setEvaluated] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const numScore = parseInt(score, 10) || 0;
  const isQualified = category === 'General' ? numScore >= 164 : numScore >= 129;

  const handleCheck = (e) => {
    e.preventDefault();
    if (numScore > 0) {
      setEvaluated(true);
    }
  };

  const handleBook = (country) => {
    onClose();
    navigate(`/enquiry?country=${encodeURIComponent(country)}&neetScore=${numScore}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-xl shadow-2xl relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ivory text-ink flex items-center justify-center hover:bg-line transition-colors"
        >
          <FiX size={20} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-coral/10 text-coral flex items-center justify-center">
            <FiAward size={22} />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-navy">NEET Score Eligibility Checker</h3>
            <p className="text-xs text-ink-soft">Instantly match your NEET score with eligible countries</p>
          </div>
        </div>

        {!evaluated ? (
          <form onSubmit={handleCheck} className="space-y-4 pt-2">
            <div>
              <label className="block text-sm font-medium text-navy mb-1.5">Enter your NEET Score (0 – 720)</label>
              <input
                type="number"
                min="0"
                max="720"
                required
                value={score}
                onChange={(e) => setScore(e.target.value)}
                placeholder="e.g. 185"
                className="input text-lg font-semibold"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-navy mb-1.5">Category</label>
              <div className="grid grid-cols-2 gap-3">
                {['General', 'OBC / SC / ST'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`py-2.5 px-4 rounded-xl border text-sm font-medium transition-all ${
                      category === cat
                        ? 'border-coral bg-coral/10 text-coral font-semibold'
                        : 'border-line text-ink-soft hover:border-coral'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-coral text-white font-medium py-3 text-sm hover:bg-coral-dark transition-colors shadow-md mt-2"
            >
              Check My Eligibility Now
            </button>
          </form>
        ) : (
          <div className="space-y-4 pt-2">
            <div className={`p-4 rounded-2xl border ${isQualified ? 'bg-teal-soft border-teal/30' : 'bg-amber-50 border-amber-200'}`}>
              <div className="flex items-center gap-2">
                {isQualified ? (
                  <FiCheckCircle className="text-teal text-lg shrink-0" />
                ) : (
                  <FiXCircle className="text-amber-600 text-lg shrink-0" />
                )}
                <span className="font-semibold text-sm text-navy">
                  {isQualified ? `NEET Qualified (${numScore} Marks)` : `NEET Score: ${numScore} Marks`}
                </span>
              </div>
              <p className="text-xs text-ink-soft mt-1">
                {isQualified
                  ? 'Congratulations! You are eligible for direct admission in top NMC/WHO recognized medical universities.'
                  : 'You can still reserve your MBBS seat while preparing for qualifying or exploring alternative top options.'}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-navy">Eligible Destination Matches</p>
              {DESTINATIONS_ELIGIBILITY.map((dest) => {
                const eligible = numScore >= dest.minScore;
                return (
                  <div
                    key={dest.country}
                    className="p-3.5 rounded-2xl border border-line flex items-center justify-between hover:border-coral transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-navy text-sm">{dest.country}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-soft text-teal font-medium">NMC Recognized</span>
                      </div>
                      <p className="text-xs text-ink-soft mt-0.5 font-mono">{dest.fees} · {dest.medium}</p>
                    </div>
                    <button
                      onClick={() => handleBook(dest.country)}
                      className="rounded-full bg-navy text-white text-xs font-medium px-4 py-2 hover:bg-coral transition-colors"
                    >
                      Apply Now
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEvaluated(false)}
                className="flex-1 rounded-full border border-line py-2.5 text-xs font-medium text-navy hover:bg-ivory"
              >
                Re-check Score
              </button>
              <button
                type="button"
                onClick={() => handleBook('General')}
                className="flex-1 rounded-full bg-coral text-white py-2.5 text-xs font-medium hover:bg-coral-dark"
              >
                Get Personalised Counselling
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
