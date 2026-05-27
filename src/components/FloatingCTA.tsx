import { Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 800);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      className="fixed bottom-8 right-8 px-6 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-full shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 flex items-center gap-3 z-50 animate-bounce-subtle"
      onClick={() => window.location.href = '#contact'}
    >
      <Calendar size={20} />
      <span className="hidden sm:inline">Schedule a Consultation</span>
      <span className="sm:hidden">Contact</span>
    </button>
  );
}
