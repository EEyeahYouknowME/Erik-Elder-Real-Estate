import { ArrowRight } from 'lucide-react';
import noeValleyImg from '../assets/image.png';
import sunsetDunesImg from '../assets/Sunset_Dunes.jpg';
import valleyGreatRoomImg from '../assets/Valley_Great_Room_1.jpg';

interface Neighborhood {
  name: string;
  description: string;
  image: string;
  highlights: string[];
  link: string;
}

export default function Neighborhoods() {
  const neighborhoods: Neighborhood[] = [
    {
      name: 'Noe Valley',
      description: 'Victorian mansions and stunning bay views define this prestigious neighborhood.',
      image: valleyGreatRoomImg,
      highlights: ['Historic Architecture', 'Luxury Estates', 'Bay Views'],
      link: 'https://en.wikipedia.org/wiki/Pacific_Heights,_San_Francisco'
    },
    {
      name: 'Sunset Dunes',
      description: 'Charming neighborhood with a village feel and sunny microclimates.',
      image: sunsetDunesImg,
      highlights: ['Family Friendly', 'Local Shops', 'Sunny Weather'],
      link: '#'
    },
    {
      name: 'Marina District',
      description: 'Waterfront living with yacht harbors and Golden Gate Bridge views.',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1000&auto=format&fit=crop',
      highlights: ['Waterfront', 'Recreation', 'Dining Scene'],
      link: '#'
    },
    {
      name: 'Bernal Heights',
      description: 'Home to the iconic Lombard Street with panoramic city vistas.',
      image: noeValleyImg,
      highlights: ['Cable Cars', 'Panoramic Views', 'Urban Living'],
      link: '#'
    },
    {
      name: 'Mission District',
      description: 'Vibrant cultural hub with world-class dining and art scene.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop',
      highlights: ['Arts & Culture', 'Nightlife', 'Diverse Dining'],
      link: '#'
    },
    {
      name: 'SOMA',
      description: 'Modern condos and lofts in San Francisco\'s tech and innovation center.',
      image: 'https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=1000&auto=format&fit=crop',
      highlights: ['Tech Hub', 'Modern Living', 'Urban Energy'],
      link: '#'
    }
  ];

  return (
    <section id="neighborhoods" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">
            Neighborhood <span className="text-amber-500">Expertise</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Intimate knowledge of San Francisco's most sought-after communities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {neighborhoods.map((neighborhood, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={neighborhood.image}
                  alt={neighborhood.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
              </div>

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="font-serif text-3xl text-white mb-3 transform group-hover:translate-y-0 transition-transform">
                  {neighborhood.name}
                </h3>
                <p className="text-gray-200 mb-4 leading-relaxed">
                  {neighborhood.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {neighborhood.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full border border-white/30"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <a href={neighborhood.link} target="_blank" rel="noopener noreferrer" className="flex items-center text-amber-400 font-semibold group-hover:gap-3 gap-2 transition-all">
                  Explore Area
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
