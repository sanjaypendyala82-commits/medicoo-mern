import { useState, useEffect } from 'react';
import { FiCheckCircle, FiX } from 'react-icons/fi';

const TOASTS = [
  { name: 'Rahul S.', city: 'Hyderabad', country: 'Georgia', time: '2 mins ago' },
  { name: 'Ananya P.', city: 'Vijayawada', country: 'Russia', time: '5 mins ago' },
  { name: 'Vikram K.', city: 'Guntur', country: 'Uzbekistan', time: '12 mins ago' },
  { name: 'Sneha M.', city: 'Visakhapatnam', country: 'Kyrgyzstan', time: '18 mins ago' },
  { name: 'Aditya R.', city: 'Bengaluru', country: 'Armenia', time: '25 mins ago' },
  { name: 'Pooja T.', city: 'Chennai', country: 'Vietnam', time: '30 mins ago' },
];

export default function SocialProofToast() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    // First toast after 4 seconds
    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 4000);

    // Rotate every 16 seconds
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % TOASTS.length);
        setVisible(true);
      }, 800);
    }, 16000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [dismissed]);

  if (dismissed || !visible) return null;

  const current = TOASTS[index];

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-xs bg-white rounded-2xl p-3.5 shadow-2xl border border-line flex items-start gap-3 animate-fade-in text-left hidden sm:flex">
      <div className="w-8 h-8 rounded-full bg-teal-soft text-teal flex items-center justify-center shrink-0 mt-0.5">
        <FiCheckCircle size={16} />
      </div>
      <div className="flex-1 pr-2">
        <p className="text-xs font-medium text-navy">
          <span className="font-semibold text-coral">{current.name}</span> from {current.city}
        </p>
        <p className="text-[11px] text-ink-soft mt-0.5">
          Enquired for MBBS in <span className="font-semibold text-teal">{current.country}</span>
        </p>
        <span className="text-[9px] text-ink-soft/70 font-mono mt-1 block">{current.time}</span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-ink-soft/50 hover:text-ink transition-colors p-1"
        aria-label="Dismiss toast"
      >
        <FiX size={14} />
      </button>
    </div>
  );
}
