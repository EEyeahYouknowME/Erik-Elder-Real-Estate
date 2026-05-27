import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import headshotImage from '../assets/ErikElderHeadshot2.jpeg';
import PropertyFitCalculator from './PropertyFitCalculator';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Recent Transactions', href: '#properties' },
    { name: 'Neighborhoods', href: '#neighborhoods' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src={headshotImage}
              alt="Erik Elder"
              className="w-[92px] h-[92px] object-cover border-2 border-amber-400 shadow-lg"
            />
            <div className="flex flex-col gap-2">
              <h2 className="font-serif text-2xl md:text-3xl text-white font-bold">
                Erik <span className="text-amber-400">Elder</span>
              </h2>
              <PropertyFitCalculator />
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-200 hover:text-amber-400 transition-colors duration-300 font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <a href="tel:415-652-6160" className="flex items-center gap-2 text-gray-200 hover:text-amber-400 transition-colors">
              <Phone size={18} />
              <span className="text-sm">(415) 652-6160</span>
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-700 pt-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-gray-200 hover:text-amber-400 transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 space-y-2">
              <a href="tel:415-652-6160" className="flex items-center gap-2 text-gray-200 py-2">
                <Phone size={18} />
                <span>(415) 652-6160</span>
              </a>
              <a href="mailto:erik@elderrealestate.com" className="flex items-center gap-2 text-gray-200 py-2">
                <Mail size={18} />
                <span>erik@elderrealestate.com</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
