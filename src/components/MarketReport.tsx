import { ArrowLeft, Download, TrendingUp, Home, Building2, Clock, BarChart3 } from 'lucide-react';

interface MarketReportProps {
  onBack: () => void;
}

export default function MarketReport({ onBack }: MarketReportProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            Back to Home
          </button>
          <a
            href="/The_State_of_Real_Estate_in_San_Francisco_2026__The_Great_Inventory_Crisis.pdf"
            download
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            <Download size={18} />
            Download PDF
          </a>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-slate-900 text-white pb-16 pt-8">
        <div className="max-w-4xl mx-auto px-6">
          <span className="inline-block px-4 py-1.5 bg-amber-500 text-white text-sm font-semibold rounded-full mb-6">
            Market Analysis
          </span>
          <h1 className="font-serif text-4xl md:text-6xl leading-tight mb-6">
            The State of Real Estate in<br />
            <span className="text-amber-400">San Francisco Q2 2026</span>
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl">
            The Great Inventory Crisis: A collision of structural supply shortage and AI-driven wealth expansion reshaping San Francisco's property market.
          </p>
          <div className="flex items-center gap-6 mt-8 text-gray-400 text-sm">
            <span>April 2026</span>
            <span>·</span>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>8 min read</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div className="bg-amber-50 border-y border-amber-100">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Home, label: 'Active Listings', value: '< 550', sub: 'entire city' },
              { icon: TrendingUp, label: 'Below 10-yr Avg', value: '40%', sub: 'inventory deficit' },
              { icon: BarChart3, label: 'Median SFH Price', value: '$1.85M', sub: '$1.7M – $2.0M range' },
              { icon: Clock, label: 'Days on Market', value: '12–14', sub: 'average DOM' },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-amber-500/10 rounded-xl mb-3">
                  <Icon className="text-amber-600" size={20} />
                </div>
                <div className="font-serif text-2xl font-bold text-slate-900">{value}</div>
                <div className="text-sm font-semibold text-slate-700 mt-0.5">{label}</div>
                <div className="text-xs text-gray-500">{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-6 py-16 prose-custom">
        <div className="space-y-12 text-gray-700 leading-relaxed">

          <section>
            <p className="text-xl text-slate-800 font-medium leading-relaxed">
              San Francisco's real estate market in 2026 is defined by a singular, high-stakes phenomenon: the collision of a structural supply crisis with a massive, AI-driven wealth expansion. The market is no longer just about location — it is about speed, scarcity, and the strategic deployment of capital in a landscape where demand far outstrips the physical reality of the city.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-slate-900 mb-4">The Scarcity Narrative: Staggeringly Low Inventory</h2>
            <p className="mb-4">
              The most critical metric defining the current market is the absolute evaporation of available housing. According to recent data synthesized from the San Francisco Business Times and local brokerage tracking, the city is experiencing a supply floor that many analysts once thought impossible.
            </p>
            <div className="bg-slate-50 border-l-4 border-amber-500 rounded-r-xl p-6 my-6 space-y-4">
              <div>
                <span className="font-semibold text-slate-900">Total Active Inventory:</span>
                <span className="text-gray-700"> Fewer than 550 total homes (single-family and condos combined) are currently available for sale across the entire 49-square-mile peninsula.</span>
              </div>
              <div>
                <span className="font-semibold text-slate-900">Historical Context:</span>
                <span className="text-gray-700"> This represents a "staggeringly low" volume, nearly 40% below the ten-year seasonal average.</span>
              </div>
              <div>
                <span className="font-semibold text-slate-900">The Velocity Factor:</span>
                <span className="text-gray-700"> Vanguard Properties reports that the lack of "new blood" in listings is creating a vacuum effect, where any high-quality asset is absorbed almost instantly.</span>
              </div>
            </div>
            <p>
              This is not a traditional "slow" market; it is a <em>locked market</em>. Homeowners who locked in sub-3% mortgage rates years ago remain "gilded in place," while the new guard of San Francisco — fueled by the 2024–2025 AI IPO wave — is left fighting over a handful of trophy properties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-slate-900 mb-4">The AI Wealth Boom Meets the Structural Supply Crisis</h2>
            <p className="mb-4">
              San Francisco has reclaimed its title as the global epicenter of the "Intelligence Age." As Patrick Carlisle, Chief Market Analyst at Compass, has frequently noted, the city's real estate cycles are inextricably linked to the performance of the tech sector.
            </p>
            <p className="mb-4">
              In 2026, we are seeing the "Second Great Tech Boom" manifest in the physical world. The concentration of wealth generated by the maturation of generative AI platforms has created a new class of buyer. These individuals are not just looking for homes; they are looking for high-tech sanctuaries — properties with smart-grid integration, home-office suites that resemble mission control centers, and wellness-centric amenities.
            </p>
            <p>
              However, this surge in purchasing power has collided head-on with a city that is geographically constrained and architecturally protected. The result: the "entry-level" price point has shifted entirely, particularly in the single-family sector.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-slate-900 mb-6">Key Metrics: The 2026 Pricing Reality</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-slate-900 text-white rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                    <Home className="text-amber-400" size={20} />
                  </div>
                  <h3 className="font-serif text-xl">Single-Family Homes</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">The SFH market has reached a fever pitch. Because of limited land and NIMBY historical resistance to density, the detached home remains the ultimate luxury asset.</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span className="text-gray-400">Median Sales Price</span><span className="font-semibold text-amber-400">$1.7M – $2.0M</span></li>
                  <li className="flex justify-between"><span className="text-gray-400">Price / Sq Ft (premium)</span><span className="font-semibold text-amber-400">&gt; $1,200</span></li>
                  <li className="flex justify-between"><span className="text-gray-400">Days on Market</span><span className="font-semibold text-amber-400">~12–14 days</span></li>
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                    <Building2 className="text-amber-600" size={20} />
                  </div>
                  <h3 className="font-serif text-xl text-slate-900">The Condo Market</h3>
                </div>
                <p className="text-gray-600 text-sm mb-4">After stagnation in the early 2020s, the condo market has staged a significant comeback driven by Return to Office mandates and the revitalization of downtown as an AI Innovation District.</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between"><span className="text-gray-500">Hayes Valley / Yerba Buena</span><span className="font-semibold text-slate-900">Double-digit YoY</span></li>
                  <li className="flex justify-between"><span className="text-gray-500">Inventory</span><span className="font-semibold text-slate-900">Tight but fluid</span></li>
                  <li className="flex justify-between"><span className="text-gray-500">Trend</span><span className="font-semibold text-slate-900">Strong rebound</span></li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-slate-900 mb-4">The Blistering Pace of Transactions</h2>
            <p className="mb-6">
              The "Days on Market" metric is perhaps the most telling indicator of buyer urgency. In 2026, a house sitting for 21 days is considered a "problem property." The standard procedure now involves:
            </p>
            <div className="space-y-4">
              {[
                { step: '01', title: 'Pre-Marketing', desc: '48 hours of "Coming Soon" buzz to build anticipation and a qualified buyer list.' },
                { step: '02', title: 'The Sprint', desc: 'One weekend of private showings — curated, fast-paced, and designed to create urgency.' },
                { step: '03', title: 'The Result', desc: 'Non-contingent offers, often 10–15% over asking, finalized within 12 days.' },
              ].map(({ step, title, desc }) => (
                <div key={step} className="flex gap-5 items-start">
                  <div className="w-10 h-10 rounded-full bg-amber-500 text-white font-bold text-sm flex items-center justify-center flex-shrink-0">
                    {step}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 mb-1">{title}</div>
                    <div className="text-gray-600">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-serif text-3xl text-slate-900 mb-4">The Rise of the ADU and "Bio-Living"</h2>
            <p className="mb-4">
              We are seeing a trend where homeowners are maximizing the value of their limited footprints. High-tech Accessory Dwelling Units (ADUs) and "bio-living" lighting systems — designed to mimic natural circadian rhythms — are the new renovation of choice. These upgrades specifically target the tech-savvy tenant or the multi-generational AI-professional family.
            </p>
            <h3 className="font-serif text-xl text-slate-900 mt-6 mb-3">Neighborhoods to Watch in Late 2026</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { name: 'The Sunset & Richmond', zip: '94122 / 94121', desc: 'Once "affordable" suburbs, now high-demand zones for surfers and techies seeking proximity to the coast and Golden Gate Park.' },
                { name: 'Potrero Hill', zip: 'Mission Bay Adjacent', desc: 'High-yield potential due to proximity to the burgeoning biotech and AI hubs in Mission Bay.' },
              ].map(({ name, zip, desc }) => (
                <div key={name} className="border border-slate-200 rounded-xl p-5">
                  <div className="font-semibold text-slate-900">{name}</div>
                  <div className="text-amber-600 text-xs font-medium mb-2">{zip}</div>
                  <div className="text-gray-600 text-sm">{desc}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-slate-900 text-white rounded-2xl p-8 md:p-10">
            <h2 className="font-serif text-3xl mb-4">Conclusion: The New Normal</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The state of San Francisco real estate in 2026 is one of extreme exclusivity. We are witnessing a city that has refined itself into a high-octane engine of wealth and innovation. With inventory remaining at "staggeringly low" levels and the median price for a single-family home firmly anchored between $1.7M and $2.0M, the market is not for the faint of heart.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              For the modern investor, the message is clear: <strong className="text-amber-400">speed is a currency.</strong> In a market where houses disappear in under 14 days, the integration of high-tech lifestyle platforms and expert brokerage insight is the only way to secure a piece of the peninsula.
            </p>
            <a
              href="/The_State_of_Real_Estate_in_San_Francisco_2026__The_Great_Inventory_Crisis.pdf"
              download
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              <Download size={18} />
              Download Full Report PDF
            </a>
          </section>

        </div>
      </article>
    </div>
  );
}
