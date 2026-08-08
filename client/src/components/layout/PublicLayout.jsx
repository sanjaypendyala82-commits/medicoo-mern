import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from '../common/WhatsAppButton';
import BackToTop from '../common/BackToTop';
import MobileStickyBar from '../common/MobileStickyBar';
import SocialProofToast from '../common/SocialProofToast';
import ChatbotWidget from '../common/ChatbotWidget';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-ink font-body">
      <Navbar />
      <main className="flex-1 pb-16 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
      <MobileStickyBar />
      <SocialProofToast />
      <ChatbotWidget />
    </div>
  );
}
