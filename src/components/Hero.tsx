import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=2832&auto=format&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/70"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center" style={{ marginTop: '-25px' }}>
        <h1 className="font-serif text-white mb-6 tracking-tight animate-fade-in" style={{ fontSize: '52px' }}>
          Your Trusted Guide to<br />
          <span className="text-amber-400">San Francisco Real Estate</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto">
          Expert representation in San Francisco's most prestigious neighborhoods
        </p>

      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white" size={32} />
      </div>
    </section>
  );
}
