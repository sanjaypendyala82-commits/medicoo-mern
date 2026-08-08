import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function MobileStickyBar({
  phone = '+919876543210',
  whatsapp = '+919876543210',
}) {
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  const cleanWhatsapp = whatsapp.replace(/[^0-9]/g, '');

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-line p-2.5 flex items-center gap-2 shadow-2xl">
      <a
        href={`tel:${cleanPhone}`}
        className="flex-1 rounded-full bg-navy text-white text-xs font-semibold py-3 px-4 flex items-center justify-center gap-2 active:scale-95 transition-transform"
      >
        <FiPhone className="text-gold text-sm" />
        <span>Call Now</span>
      </a>
      <a
        href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent('Hi Medico Overseas! I would like to get free counselling for MBBS abroad.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 rounded-full bg-[#25D366] text-white text-xs font-semibold py-3 px-4 flex items-center justify-center gap-2 active:scale-95 transition-transform"
      >
        <FaWhatsapp className="text-white text-base" />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}
