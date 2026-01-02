
import React, { useState } from 'react';

type ConnectionType = 'Residential' | 'Commercial' | 'Industrial';
type OwnershipStatus = 'Owned' | 'Rented';

const EligibilityChecker: React.FC = () => {
  const [state, setState] = useState('Madhya Pradesh');
  const [connection, setConnection] = useState<ConnectionType>('Residential');
  const [ownership, setOwnership] = useState<OwnershipStatus>('Owned');
  const [showResult, setShowResult] = useState(false);

  const isEligible = connection === 'Residential' && ownership === 'Owned';

  const checkEligibility = () => {
    setShowResult(true);
    // Scroll to result if on mobile
    if (window.innerWidth < 768) {
      setTimeout(() => {
        document.getElementById('eligibility-result')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <section id="eligibility-checker" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 rounded-[48px] p-8 md:p-16 border border-gray-100 shadow-sm overflow-hidden relative">
          <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-400/5 blur-[80px] -translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 rounded-full bg-yellow-500/10 text-yellow-600 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Eligibility Check</div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 tracking-tight">Are you eligible for <span className="text-yellow-500">Free Solar?</span></h2>
              <p className="text-gray-500 text-lg mb-10 max-w-lg leading-relaxed">The PM Surya Ghar Yojana has specific criteria. Check your status instantly to see if you qualify for the ₹78,000 subsidy.</p>
              
              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Select State</label>
                  <select 
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full p-4 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-yellow-500 outline-none font-bold"
                  >
                    <option>Madhya Pradesh</option>
                    <option>Uttar Pradesh</option>
                    <option>Rajasthan</option>
                    <option>Delhi</option>
                    <option>Maharashtra</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Connection Type</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(['Residential', 'Commercial', 'Industrial'] as ConnectionType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => setConnection(type)}
                        className={`p-4 rounded-2xl border-2 transition-all font-bold text-sm ${
                          connection === type 
                          ? 'border-yellow-500 bg-yellow-50 text-gray-900 shadow-md' 
                          : 'border-white bg-white text-gray-400 hover:border-gray-200'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Ownership Status</label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Owned', 'Rented'] as OwnershipStatus[]).map((status) => (
                      <button
                        key={status}
                        onClick={() => setOwnership(status)}
                        className={`p-4 rounded-2xl border-2 transition-all font-bold text-sm ${
                          ownership === status 
                          ? 'border-yellow-500 bg-yellow-50 text-gray-900 shadow-md' 
                          : 'border-white bg-white text-gray-400 hover:border-gray-200'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={checkEligibility}
                  className="w-full bg-gray-900 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-3 active:scale-95"
                >
                  Check Status Now
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </div>

            <div id="eligibility-result" className="relative min-h-[400px] flex items-center justify-center">
              {!showResult ? (
                <div className="text-center text-gray-300">
                  <div className="w-32 h-32 border-4 border-dashed border-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <p className="font-bold uppercase tracking-widest text-xs">Waiting for inputs...</p>
                </div>
              ) : (
                <div className="w-full animate-in zoom-in fade-in duration-500">
                  {isEligible ? (
                    <div className="bg-white rounded-[32px] p-10 border border-green-100 shadow-2xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4">
                        <span className="flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                      </div>
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-8">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <h3 className="text-3xl font-black text-gray-900 mb-4">You are Eligible!</h3>
                      <p className="text-gray-500 mb-8 leading-relaxed">Based on your {connection} connection in {state}, you qualify for the full PM Surya Ghar benefits.</p>
                      
                      <div className="bg-green-50 rounded-2xl p-6 mb-8 border border-green-100">
                        <p className="text-[10px] font-black uppercase text-green-600 tracking-widest mb-1">Estimated Subsidy</p>
                        <p className="text-4xl font-black text-gray-900">₹78,000</p>
                        <p className="text-xs text-green-700 mt-2 font-bold">Subject to site survey & technical report</p>
                      </div>

                      <button 
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="w-full bg-yellow-500 text-gray-900 font-black py-4 rounded-xl shadow-lg hover:bg-yellow-600 transition-all flex items-center justify-center gap-2"
                      >
                        Book Free Survey Now
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      </button>
                    </div>
                  ) : (
                    <div className="bg-white rounded-[32px] p-10 border border-red-100 shadow-2xl">
                      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-8">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
                      </div>
                      <h3 className="text-3xl font-black text-gray-900 mb-4">Not Eligible for this Scheme</h3>
                      <p className="text-gray-500 mb-8 leading-relaxed">PM Surya Ghar Yojana is currently only for <b>Residential Owned</b> properties. However, Vira Sure offers separate industrial benefits!</p>
                      
                      <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100">
                        <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1">Alternative Benefit</p>
                        <p className="text-xl font-bold text-gray-900">Commercial Tax Benefits (AD)</p>
                        <p className="text-xs text-gray-500 mt-2">Get 40% accelerated depreciation & GST savings.</p>
                      </div>

                      <button 
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        className="w-full bg-gray-900 text-white font-black py-4 rounded-xl shadow-lg hover:bg-gray-800 transition-all"
                      >
                        Consult Our Experts
                      </button>
                    </div>
                  )}
                  <button 
                    onClick={() => setShowResult(false)}
                    className="mt-6 text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors mx-auto block"
                  >
                    Reset Checker
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EligibilityChecker;
