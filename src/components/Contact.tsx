import { Mail, Phone, MapPin, Send, Facebook, Linkedin, Instagram } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyInterest: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Let's <span className="text-amber-400">Connect</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to start your real estate journey? Get in touch today
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="mb-8">
              <h3 className="font-serif text-2xl text-white mb-6">Get In Touch</h3>
              <div className="space-y-6">
                <a href="tel:415-652-6160" className="flex items-start gap-4 text-gray-300 hover:text-amber-400 transition-colors group">
                  <div className="p-3 bg-amber-500/20 rounded-lg group-hover:bg-amber-500/30 transition-colors">
                    <Phone size={24} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Phone</div>
                    <div>(415) 652-6160</div>
                  </div>
                </a>

                <a href="mailto:erik@vandermadesf.com" className="flex items-start gap-4 text-gray-300 hover:text-amber-400 transition-colors group">
                  <div className="p-3 bg-amber-500/20 rounded-lg group-hover:bg-amber-500/30 transition-colors">
                    <Mail size={24} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Email</div>
                    <div>erik@vandermadesf.com</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 text-gray-300">
                  <div className="p-3 bg-amber-500/20 rounded-lg">
                    <MapPin size={24} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Office</div>
                    <div>1252 48th Ave<br />San Francisco, CA 94122</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="text-white font-semibold mb-4">Follow Me</h4>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-white/10 rounded-lg hover:bg-amber-500 transition-colors">
                  <Instagram size={24} className="text-white" />
                </a>
                <a href="#" className="p-3 bg-white/10 rounded-lg hover:bg-amber-500 transition-colors">
                  <Facebook size={24} className="text-white" />
                </a>
                <a href="#" className="p-3 bg-white/10 rounded-lg hover:bg-amber-500 transition-colors">
                  <Linkedin size={24} className="text-white" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-2xl h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0977163806917!2d-122.42325708468149!3d37.79506597975651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808580e3e1000001%3A0x0!2zMzfCsDQ3JzQyLjIiTiAxMjLCsDI1JzE3LjciVw!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl">
            <h3 className="font-serif text-2xl text-white mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-300 mb-2 font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="(415) 652-6160"
                />
              </div>

              <div>
                <label htmlFor="propertyInterest" className="block text-gray-300 mb-2 font-medium">
                  I'm Interested In *
                </label>
                <select
                  id="propertyInterest"
                  name="propertyInterest"
                  value={formData.propertyInterest}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="">Select an option</option>
                  <option value="buying">Buying a Property</option>
                  <option value="selling">Selling a Property</option>
                  <option value="both">Both Buying & Selling</option>
                  <option value="investment">Investment Properties</option>
                  <option value="consultation">Market Consultation</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                  placeholder="Tell me about your real estate needs..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                Send Message
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
