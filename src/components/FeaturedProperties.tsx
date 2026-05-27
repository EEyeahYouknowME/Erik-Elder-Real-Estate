import { useState } from 'react';
import { Bed, Bath, Square, MapPin, Play, X } from 'lucide-react';
import valleyFrontalImg from '../assets/valley-full-frontal.jpg';
import moneyFrontImg from '../assets/money-front-of-house.jpg';
import asiaSFImg from '../assets/asia-sf-to-bodega.jpg';

interface Property {
  id: number;
  image: string;
  address: string;
  neighborhood: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  type: string;
  badge?: string;
}

export default function FeaturedProperties() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  const properties: Property[] = [
    {
      id: 1,
      image: valleyFrontalImg,
      address: '234-236 Valley Street',
      neighborhood: 'Noe Valley',
      price: '$4,225,000',
      beds: 4,
      baths: 3.5,
      sqft: '3,807',
      type: 'single-family',
      badge: 'Represented Seller'
    },
    {
      id: 2,
      image: moneyFrontImg,
      address: '122-124 Banks Street',
      neighborhood: 'Bernal Heights',
      price: '$1,585,000',
      beds: 5,
      baths: 2.5,
      sqft: '1750',
      type: 'duplex',
      badge: 'Represented Buyer'
    },
    {
      id: 3,
      image: asiaSFImg,
      address: 'AsiaSF to 201 Bodega',
      neighborhood: 'SOMA',
      price: '$2,055,000',
      beds: 0,
      baths: 0,
      sqft: '4,300',
      type: 'condo',
      badge: 'Negotiated Asset Purchase and Lease'
    },
  ];

  const openVideo = (url: string) => {
    setVideoUrl(url);
    setVideoOpen(true);
  };

  const closeVideo = () => {
    setVideoOpen(false);
    setVideoUrl('');
  };

  return (
    <>
      <section id="properties" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          {/* Video Frame */}
          <div className="relative rounded-2xl overflow-hidden mb-16 shadow-2xl group cursor-pointer" style={{ aspectRatio: '16/7' }}
            onClick={() => openVideo('https://www.youtube.com/embed/dQw4w9WgXcQ')}
          >
            <img
              src={valleyFrontalImg}
              alt="Property video preview"
              className="w-full h-full object-cover brightness-50 group-hover:brightness-40 transition-all duration-500"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="w-20 h-20 rounded-full bg-amber-400 bg-opacity-90 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                <Play size={32} className="text-slate-900 ml-1" fill="currentColor" />
              </div>
              <p className="text-white text-lg font-medium tracking-wide opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                Watch Property Tour
              </p>
            </div>
            <div className="absolute inset-0 ring-1 ring-white ring-opacity-10 rounded-2xl pointer-events-none" />
          </div>

          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Recently <span className="text-amber-400">Bought</span> and <span className="text-amber-400">Sold Properties</span><br />and Asset Transactions
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore our portfolio of successfully sold luxury homes throughout San Francisco
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <div
                key={property.id}
                className="group relative bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {property.badge && (
                  <div className="absolute top-4 right-4 z-10 bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    {property.badge}
                  </div>
                )}

                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.address}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <button
                    onClick={() => openVideo('https://www.youtube.com/embed/dQw4w9WgXcQ')}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black bg-opacity-30"
                  >
                    <div className="w-14 h-14 rounded-full bg-amber-400 bg-opacity-90 flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200">
                      <Play size={22} className="text-slate-900 ml-0.5" fill="currentColor" />
                    </div>
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-1">
                        {property.address}
                      </h3>
                      <div className="flex items-center text-gray-400 text-sm">
                        <MapPin size={14} className="mr-1" />
                        {property.neighborhood}
                      </div>
                    </div>
                  </div>

                  <div className="text-3xl font-serif font-bold text-amber-400 mb-4">
                    {property.price}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                    {property.beds > 0 && (
                      <div className="flex items-center text-gray-300">
                        <Bed size={18} className="mr-2" />
                        <span className="text-sm">{property.beds} Beds</span>
                      </div>
                    )}
                    {property.baths > 0 && (
                      <div className="flex items-center text-gray-300">
                        <Bath size={18} className="mr-2" />
                        <span className="text-sm">{property.baths} Baths</span>
                      </div>
                    )}
                    <div className="flex items-center text-gray-300">
                      <Square size={18} className="mr-2" />
                      <span className="text-sm">{property.sqft} sq.ft</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm p-4"
          onClick={closeVideo}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl bg-black"
            style={{ aspectRatio: '16/9' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeVideo}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black bg-opacity-60 flex items-center justify-center text-white hover:bg-opacity-90 transition-colors duration-200"
            >
              <X size={18} />
            </button>
            <iframe
              src={videoUrl}
              className="w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
