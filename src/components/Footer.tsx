import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Properties', href: '#properties' },
    { name: 'Neighborhoods', href: '#neighborhoods' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-slate-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-serif text-3xl text-white mb-4">
              Erik <span className="text-amber-400">Elder</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner in San Francisco real estate, dedicated to making your property dreams a reality.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-amber-500 transition-colors">
                <Instagram size={20} className="text-white" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-amber-500 transition-colors">
                <Facebook size={20} className="text-white" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-amber-500 transition-colors">
                <Linkedin size={20} className="text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:415-652-6160" className="flex items-center gap-3 text-gray-400 hover:text-amber-400 transition-colors">
                  <Phone size={18} />
                  (415) 652-6160
                </a>
              </li>
              <li>
                <a href="mailto:erik@elderrealestate.com" className="flex items-center gap-3 text-gray-400 hover:text-amber-400 transition-colors">
                  <Mail size={18} />
                  erik@elderrealestate.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>2500 Van Ness Avenue<br />San Francisco, CA 94109</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">
              Stay updated with the latest market insights and property listings.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="px-4 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              {currentYear} Erik Elder Real Estate. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-amber-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-amber-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
