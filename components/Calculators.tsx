
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SolarCalculationInputs, SolarCalculationOutputs } from '../types';
import { SOLAR_CONSTANTS } from '../constants';

const Calculator: React.FC = () => {
  const [inputs, setInputs] = useState<SolarCalculationInputs>({
    monthlyBill: 3000,
    isResidential: true,
    roofType: 'RCC',
    tariff: 8,
  });

  const results = useMemo((): SolarCalculationOutputs => {
    const unitsPerMonth = inputs.monthlyBill / inputs.tariff;
    const dailyRequirement = unitsPerMonth / 30;
    const systemSize = Math.ceil((dailyRequirement / SOLAR_CONSTANTS.ENERGY_PER_KW_DAILY) * 2) / 2; // Round to nearest 0.5
    
    const estimatedCost = systemSize * SOLAR_CONSTANTS.COST_PER_KW;
    
    let subsidy = 0;
    if (inputs.isResidential) {
      if (systemSize >= 3) {
        subsidy = SOLAR_CONSTANTS.MAX_SUBSIDY_3KW;
      } else if (systemSize >= 2) {
        subsidy = SOLAR_CONSTANTS.SUBSIDY_2KW;
      } else if (systemSize >= 1) {
        subsidy = SOLAR_CONSTANTS.SUBSIDY_1KW;
      }
    }

    const netCost = estimatedCost - subsidy;
    const monthlySavings = (systemSize * SOLAR_CONSTANTS.ENERGY_PER_KW_DAILY * 30 * inputs.tariff);
    const paybackYears = netCost / (monthlySavings * 12);
    const total25YearSavings = (monthlySavings * 12 * 25) - netCost;

    return {
      systemSize,
      estimatedCost,
      subsidy,
      netCost,
      monthlySavings,
      paybackYears,
      total25YearSavings,
      panelsCount: Math.ceil((systemSize * 1000) / SOLAR_CONSTANTS.PANEL_WATTAGE),
      areaRequired: systemSize * SOLAR_CONSTANTS.AREA_PER_KW,
    };
  }, [inputs]);

  const chartData = [
    { name: 'Year 1', savings: results.monthlySavings * 12 },
    { name: 'Year 5', savings: results.monthlySavings * 12 * 5 },
    { name: 'Year 10', savings: results.monthlySavings * 12 * 10 },
    { name: 'Year 25', savings: results.monthlySavings * 12 * 25 },
  ];

  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Solar Savings Calculator
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            See how much you can save with PM Surya Ghar Muft Bijli Yojana
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Inputs */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="bg-yellow-400 w-2 h-8 rounded-full"></span>
              Enter Your Details
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Average Monthly Bill (₹)
                </label>
                <input
                  type="range"
                  min="500"
                  max="50000"
                  step="500"
                  value={inputs.monthlyBill}
                  onChange={(e) => setInputs({ ...inputs, monthlyBill: Number(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                />
                <div className="flex justify-between mt-2 font-bold text-gray-900">
                  <span>₹ 500</span>
                  <span className="text-yellow-600 text-lg">₹ {inputs.monthlyBill.toLocaleString()}</span>
                  <span>₹ 50,000</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setInputs({ ...inputs, isResidential: true })}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${inputs.isResidential ? 'bg-yellow-500 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                >
                  Residential
                </button>
                <button
                  onClick={() => setInputs({ ...inputs, isResidential: false })}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${!inputs.isResidential ? 'bg-yellow-500 text-white shadow-lg' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
                >
                  Commercial
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Electricity Tariff (₹/Unit)</label>
                  <input
                    type="number"
                    value={inputs.tariff}
                    onChange={(e) => setInputs({...inputs, tariff: Number(e.target.value)})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-yellow-500 focus:border-yellow-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Roof Type</label>
                  <select
                    value={inputs.roofType}
                    onChange={(e) => setInputs({...inputs, roofType: e.target.value as any})}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option value="RCC">RCC Concrete</option>
                    <option value="Tin">Tin Shade</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Outputs */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                <p className="text-yellow-800 text-sm font-medium">Recommended System</p>
                <p className="text-3xl font-bold text-gray-900">{results.systemSize} kW</p>
                <p className="text-gray-500 text-xs mt-1">~{results.panelsCount} Solar Panels</p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <p className="text-green-800 text-sm font-medium">Govt. Subsidy</p>
                <p className="text-3xl font-bold text-gray-900">₹ {results.subsidy.toLocaleString()}</p>
                <p className="text-gray-500 text-xs mt-1">PM Surya Ghar Yojana</p>
              </div>
            </div>

            <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-xl">
              <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-700">
                <div>
                  <p className="text-gray-400 text-sm">Estimated Net Investment</p>
                  <p className="text-4xl font-bold text-yellow-400">₹ {results.netCost.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-sm">Payback Period</p>
                  <p className="text-2xl font-bold">{results.paybackYears.toFixed(1)} Years</p>
                </div>
              </div>

              <div className="h-48 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                      itemStyle={{ color: '#FBBF24' }}
                    />
                    <Bar dataKey="savings" fill="#FBBF24" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-xs text-gray-400 mt-2">Cumulative Savings Over Time</p>
            </div>

            <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all transform hover:scale-[1.02]">
              Get Instant Quotation (PDF)
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
