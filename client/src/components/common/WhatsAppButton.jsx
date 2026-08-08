import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton({ phone = '+919876543210', message = 'Hi Medico Overseas! I would like to get free counselling for MBBS abroad.' }) {
  const whatsappUrl = `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center animate-pulse-slow group"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} className="drop-shadow" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out font-medium text-sm pl-0 group-hover:pl-2">
        Chat with Counsellor
      </span>
    </a>
  );
}
