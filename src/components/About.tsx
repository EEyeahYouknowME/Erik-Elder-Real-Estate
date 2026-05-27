import { Award, MapPin, FileText } from 'lucide-react';
import headshotImage from '../assets/erik-elder-headshot.jpeg';

export default function About() {
  const stats = [
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: MapPin, value: '$7M+', label: 'Transactions' }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-slate-900/20 rounded-2xl transform rotate-3"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={headshotImage}
                alt="Erik Elder"
                className="w-full h-[600px] object-cover"
              />
            </div>
            <div className="mt-6 flex justify-center">
              <a
                href="#"
                download="How-is-the-housing-market-in-SF.pdf"
                className="flex items-center gap-3 px-6 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-medium"
              >
                <FileText size={24} />
                <span>How is the housing market in SF?</span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-6">
              Meet <span className="text-amber-500">Erik Elder</span>
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              With over 15 years of experience as an owner/operator of Short Term Rentals, I've built my brand on my unwavering dedication to my client's and guest's wants and needs.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Having lived in San Francisco for 25 years, I have developed intimate knowledge of the diverse neighborhoods that amazing people want to call home.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Whether you're buying your first home, selling a cherished property, or expanding your investment portfolio, I am committed to making your real estate journey fun, seamless and rewarding.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-6 bg-white hover:shadow-xl transition-shadow duration-300">
                  <stat.icon className="w-8 h-8 text-amber-500 mx-auto mb-3" />
                  <div className="font-serif text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-medium">
                Duplex Expert
              </div>
              <div className="px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-medium">
                Top Agent 2025
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
