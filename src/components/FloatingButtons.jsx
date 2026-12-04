import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';

export default function FloatingButtons({
  phoneNumber = '8801759945057',
  message = 'Hello Home Bites! I need help with an order.',
}) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const cleanNumber = String(phoneNumber).replace(/[^\d]/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      {/* Scroll to Top Button — Red & Green Premium Design */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="group relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-red-500/80 bg-gradient-to-br from-emerald-800 via-green-900 to-emerald-950 text-white shadow-lg shadow-emerald-950/35 ring-2 ring-emerald-400/20 transition-all duration-300 hover:-translate-y-1 hover:border-red-400 hover:from-red-600 hover:via-red-600 hover:to-red-700 hover:shadow-xl hover:shadow-red-600/30 active:scale-95"
        >
          <span className="absolute inset-0.5 rounded-full border border-white/15 pointer-events-none" />
          <ArrowUp className="h-5 w-5 text-red-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-white" />
        </button>
      )}

      {/* WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-emerald-950/25 ring-2 ring-white/80 transition-all duration-300 hover:-translate-y-1 hover:bg-[#20bd5a] active:scale-95"
      >
        <MessageCircle className="h-6 w-6 fill-current" />
      </a>
    </div>
  );
}