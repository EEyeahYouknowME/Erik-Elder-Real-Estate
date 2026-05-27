import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  text: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Gregg & Allie Clapp',
      location: 'Noe Valley',
      rating: 5,
      text: 'Erik was instrumental in selling our beautiful home in Noe Valley. He was not only part of the listing team; he was also the one that found the buyer, and we are so grateful for his business acumen and negotiation skills',
    },
    {
      id: 2,
      name: 'Scott M.',
      location: 'Bernal Heights',
      rating: 5,
      text: 'I am a real estate investor and after telling Erik about my real estate intentions to buy a duplex in Bernal Heights, I received the keys to my beautiful duplex that has already appreciated 25%.  Erik expertly negotiated the buy price - just wow.',
    },
    {
      id: 3,
      name: 'William M.',
      location: 'Marina District',
      rating: 5,
      text: 'I really appreciate Erik\'s resiliency and negotiation skills during my purchase of a business asset. The deal was almost canceled two times, but Erik helped keep the deal on the tracks and finally close. He is a hero in my mind.',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 mb-4">
            Client <span className="text-amber-500">Success Stories</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Hear from satisfied clients who trusted me with their real estate journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Quote className="absolute top-6 right-6 text-amber-400/20" size={48} />

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-amber-500 fill-amber-500" size={18} />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-gray-600 text-sm">{testimonial.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
