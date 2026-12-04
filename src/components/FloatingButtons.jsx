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
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-2.5 sm:bottom-6 sm:right-6">
      {/* Scroll to Top Button (৩০০px নিচে স্ক্রল করলে দেখা যাবে) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-900/15 bg-white text-brand-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-brand-50 active:scale-95"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-[#20bd5a] active:scale-95"
      >
        <MessageCircle className="h-6 w-6 fill-current" />
      </a>
    </div>
  );
}