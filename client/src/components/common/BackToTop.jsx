import { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-24 right-6 sm:bottom-24 z-30 w-10 h-10 rounded-full bg-navy/90 text-gold flex items-center justify-center shadow-lg hover:bg-navy hover:scale-110 transition-all duration-300 border border-white/20"
      aria-label="Back to top"
    >
      <FiArrowUp size={18} />
    </button>
  );
}
