import { useState, useRef, useEffect } from 'react';
import { FiMessageSquare, FiX, FiSend, FiUser, FiBot } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const QUICK_QUESTIONS = [
  'What are the eligibility requirements?',
  'Which countries are NMC & WHO recognized?',
  'What is the fee structure?',
  'Is Indian mess available in hostels?',
  'How to book free counselling?',
];

const BOT_RESPONSES = {
  'eligibility': 'For MBBS abroad: Minimum 50% in PCB (10+2) for General category (40% for SC/ST/OBC) and a qualified NEET score. Would you like to test your NEET score with our eligibility checker?',
  'recognized': 'All 6 official destinations (Russia, Georgia, Kyrgyzstan, Uzbekistan, Armenia, and Vietnam) feature 100% NMC & WHO recognized government universities.',
  'fee': 'Tuition fees start from $2,800/yr in Kyrgyzstan, $3,000/yr in Russia & Uzbekistan, $3,500/yr in Armenia, $4,000/yr in Vietnam, and $4,500/yr in Georgia.',
  'hostel': 'Yes! All recommended universities feature dedicated Indian hostels with 100% pure Indian veg & non-veg mess managed by experienced Indian chefs.',
  'counselling': 'You can book a free 1-on-1 profile evaluation call with our senior counsellors by clicking the "Get Free Counselling" button or calling +91 98765 43210.',
  'default': 'Thank you for reaching out! Our senior counsellor will provide complete guidance. You can also chat directly on WhatsApp at +91 98765 43210.',
};

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hi! 👋 Welcome to Medico Overseas. How can I help you regarding your MBBS abroad journey today?',
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user', text }];
    setMessages(newMessages);
    if (!textToSend) setInput('');

    // Determine bot response
    setTimeout(() => {
      const lower = text.toLowerCase();
      let responseText = BOT_RESPONSES.default;

      if (lower.includes('eligib') || lower.includes('requirement')) responseText = BOT_RESPONSES.eligibility;
      else if (lower.includes('nmc') || lower.includes('who') || lower.includes('recogni')) responseText = BOT_RESPONSES.recognized;
      else if (lower.includes('fee') || lower.includes('cost') || lower.includes('price')) responseText = BOT_RESPONSES.fee;
      else if (lower.includes('hostel') || lower.includes('food') || lower.includes('mess')) responseText = BOT_RESPONSES.hostel;
      else if (lower.includes('counsell') || lower.includes('book') || lower.includes('contact')) responseText = BOT_RESPONSES.counselling;

      setMessages((prev) => [...prev, { sender: 'bot', text: responseText }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-24 left-6 z-40">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[#1F3864] text-white p-3.5 rounded-full shadow-2xl hover:bg-[#16294A] hover:scale-110 transition-all duration-300 flex items-center justify-center border border-white/20"
          aria-label="Open Chatbot Assistance"
        >
          <FiMessageSquare size={22} className="text-[#E15B3F]" />
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div className="bg-white rounded-3xl shadow-2xl border border-[#E5E9F0] w-80 sm:w-96 max-h-[520px] flex flex-col overflow-hidden animate-fade-in">
          {/* Header per color table: Navy #1F3864 bg, White text */}
          <div className="bg-[#1F3864] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#E15B3F] text-white flex items-center justify-center font-bold text-xs">
                <FiBot size={18} />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold leading-tight">Medico Assistant</h4>
                <span className="text-[10px] text-white/70">Online · Instant Answers</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white transition-colors p-1"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F5F7FA] text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-[#1F3864] text-white flex items-center justify-center shrink-0 mt-1">
                    <FiBot size={12} />
                  </div>
                )}
                {/* Bubble styling per color table */}
                <div
                  className={`max-w-[78%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-[#E15B3F] text-white font-medium rounded-br-none shadow-sm'
                      : 'bg-[#FFFFFF] text-[#1F2937] border border-[#E5E9F0] rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="leading-relaxed">{m.text}</p>
                </div>
                {m.sender === 'user' && (
                  <div className="w-6 h-6 rounded-full bg-[#E15B3F] text-white flex items-center justify-center shrink-0 mt-1">
                    <FiUser size={12} />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions Suggestions */}
          <div className="px-3 py-2 bg-white border-t border-[#E5E9F0] overflow-x-auto flex gap-1.5 scrollbar-none">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap text-[10px] font-medium bg-[#F5F7FA] text-[#1F3864] border border-[#E5E9F0] px-2.5 py-1 rounded-full hover:bg-[#E15B3F] hover:text-white transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-[#E5E9F0] flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 input text-xs py-2 px-3 border-[#E5E9F0] focus:border-[#1F3864]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-xl bg-[#E15B3F] text-white flex items-center justify-center hover:bg-[#C9472E] transition-colors shrink-0"
            >
              <FiSend size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
