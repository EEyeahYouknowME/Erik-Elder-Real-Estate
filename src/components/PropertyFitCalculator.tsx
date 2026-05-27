import { useState } from 'react';
import { X } from 'lucide-react';

const propertyData: Record<string, { ppsf: number; appliances: string[]; features: string[]; label: string }> = {
  '35-wilder': { ppsf: 1072, appliances: ['Wolf'], features: ['View', 'Open Layout'], label: '35 Wilder St' },
  '4367-21st': { ppsf: 1271, appliances: ['Bosch'], features: ['View', 'Open Layout'], label: '4367 21st St' },
  '299-maywood': { ppsf: 906, appliances: ['SS'], features: ['View', 'Open Layout'], label: '299 Maywood Dr' },
  '25-elsie': { ppsf: 1269, appliances: ['Chef'], features: ['View', 'Open Layout'], label: '25 Elsie St' },
  '234-granada': { ppsf: 632, appliances: ['Premium'], features: ['Open Layout'], label: '234 Granada Ave' },
};

interface Result {
  score: number;
  reasons: string[];
}

export default function PropertyFitCalculator() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState('35-wilder');
  const [result, setResult] = useState<Result | null>(null);

  const calculateFit = () => {
    const prop = propertyData[selectedProperty];
    let score = 0;
    const reasons: string[] = [];

    if (prop.ppsf < 800) {
      score += 40;
      reasons.push('Outstanding value (PPSF under $800)');
    } else if (prop.ppsf < 1100) {
      score += 25;
      reasons.push('Strong market-value pricing');
    }

    if (prop.appliances.includes('Wolf')) {
      score += 30;
      reasons.push('Luxury 48-inch Wolf Range upgrade included');
    } else if (prop.appliances.includes('Bosch')) {
      score += 15;
      reasons.push('Professional Bosch/LG appliance package');
    }

    if (prop.features.includes('View')) {
      score += 15;
      reasons.push('Exceptional SF views');
    }
    if (prop.features.includes('Open Layout')) {
      score += 15;
      reasons.push('Modern open floor plan');
    }

    setResult({ score, reasons });
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200 px-3 py-2 rounded-md whitespace-nowrap"
      >
        Your Perfect Fit Calculator
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">SF Property Fit Analyzer</h2>
                <p className="text-sm text-gray-500 mt-0.5">Calculate which listing matches your investment profile.</p>
              </div>
              <button
                onClick={() => { setIsOpen(false); setResult(null); }}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Property to Analyze</label>
                <select
                  value={selectedProperty}
                  onChange={(e) => { setSelectedProperty(e.target.value); setResult(null); }}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
                >
                  <option value="35-wilder">35 Wilder St ($1,072/sqft)</option>
                  <option value="4367-21st">4367 21st St ($1,271/sqft)</option>
                  <option value="299-maywood">299 Maywood Dr ($906/sqft)</option>
                  <option value="25-elsie">25 Elsie St ($1,269/sqft)</option>
                  <option value="234-granada">234 Granada Ave ($632/sqft)</option>
                </select>
              </div>

              <button
                onClick={calculateFit}
                className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition-colors text-sm"
              >
                Calculate Match Score
              </button>

              {result && (
                <div className="mt-2 space-y-4">
                  <div className="text-center">
                    <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">Fit Score</span>
                    <div className="text-5xl font-extrabold text-blue-600 mt-1">{result.score}%</div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="h-3 rounded-full transition-all duration-700"
                      style={{
                        width: `${result.score}%`,
                        background: 'linear-gradient(90deg, #3b82f6 0%, #10b981 100%)',
                      }}
                    />
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <h4 className="text-blue-800 font-bold text-sm mb-2">Why this property?</h4>
                    <ul className="text-sm text-blue-700 list-disc ml-4 space-y-1">
                      {result.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
