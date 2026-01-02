
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Calculator from './components/Calculators';
import Chatbot from './components/Chatbot';
import AdminDashboard from './components/Admin';
import EligibilityChecker from './components/EligibilityChecker';
import RoofAreaChecker from './components/RoofAreaChecker';
import { SERVICES, TRUST_BADGES, DEFAULT_SYSTEM_CONFIG } from './constants';

const Hero = () => {
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToCalculator = () => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative overflow-hidden pt-16 pb-20 lg:pt-32 lg:pb-32 bg-gray-900">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-yellow-400 opacity-10 rounded-full blur-[120px]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
              PM Surya Ghar Approved Vendor
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight mb-8">
              Power Your Home with <span className="text-yellow-400 underline decoration-yellow-400/30 text-shadow">Free Electricity</span>
            </h1>
            <p className="text-lg text-gray-400 mb-10 max-w-xl">
              Join 1,000+ happy households in Gwalior. Get up to ₹78,000 subsidy and eliminate your electricity bills forever with Vira Sure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                aria-label="Request Quote"
                onClick={scrollToContact}
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold px-8 py-4 rounded-xl shadow-2xl transition-all text-center flex items-center justify-center gap-2 group"
              >
                Get a Free Quote
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
              <button 
                aria-label="Calculate Solar Savings"
                onClick={scrollToCalculator}
                className="bg-white/5 hover:bg-white/10 text-white font-bold px-8 py-4 rounded-xl border border-white/10 transition-all text-center"
              >
                Calculate Savings
              </button>
            </div>
          </div>
          <div className="mt-12 lg:mt-0 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop" 
                alt="Solar Panel Installation Gwalior" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center text-white">
                  <div>
                    <p className="text-xs text-yellow-400 font-bold uppercase tracking-widest">Our Impact</p>
                    <p className="text-2xl font-black">2.5 MW+</p>
                    <p className="text-xs text-gray-400">Total Installed Capacity</p>
                  </div>
                  <div className="h-10 w-px bg-white/20"></div>
                  <div>
                    <p className="text-xs text-yellow-400 font-bold uppercase tracking-widest">Savings</p>
                    <p className="text-2xl font-black">₹4Cr+</p>
                    <p className="text-xs text-gray-400">Cumulative Savings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustSection = () => {
  return (
    <div className="bg-white py-12 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {TRUST_BADGES.map((badge) => (
            <div key={badge.name} className="flex flex-col items-center group">
              <img 
                src={badge.logo} 
                alt={badge.name} 
                className="h-10 md:h-12 grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 mb-2" 
              />
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{badge.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-gray-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-gray-900 sm:text-5xl tracking-tight">Our Solar Solutions</h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">Tailored energy systems for every roof in Gwalior.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="bg-white p-10 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SubsidySection = () => {
  return (
    <section id="subsidy" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-[48px] p-8 md:p-16 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400/10 blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-8">PM Surya Ghar: Muft Bijli Yojana</h2>
              <p className="text-gray-400 text-lg mb-10">The Government of India provides direct financial assistance to residential households for installing rooftop solar systems.</p>
              <div className="space-y-4">
                {[
                  { range: 'Up to 1 kW', amount: '₹30,000' },
                  { range: 'Up to 2 kW', amount: '₹60,000' },
                  { range: '3 kW and above', amount: '₹78,000 (Max)' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-yellow-500/50 transition-colors">
                    <span className="text-white font-bold">{item.range}</span>
                    <span className="text-yellow-400 font-black">{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="bg-yellow-500 p-8 rounded-[32px] text-gray-900">
                <h3 className="text-2xl font-black mb-6 italic">Why Gwalior is switching?</h3>
                <ul className="space-y-4">
                  {[
                    'Save up to ₹40,000 every year on bills',
                    '300 units of free electricity monthly',
                    'Subsidy credited directly to your bank account',
                    'Property value increases significantly'
                  ].map((text, i) => (
                    <li key={i} className="flex gap-3 font-bold">
                      <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', location: '', bill: '' });
  const [errors, setErrors] = useState<any>({});
  const [companyWa, setCompanyWa] = useState(DEFAULT_SYSTEM_CONFIG.adminWaNumber);

  useEffect(() => {
    const config = JSON.parse(localStorage.getItem('vira_system_config') || '{}');
    if (config.adminWaNumber) setCompanyWa(config.adminWaNumber);
  }, []);

  const validate = () => {
    const newErrors: any = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.phone || !/^\d{10}$/.test(formData.phone)) newErrors.phone = "Valid 10-digit number required";
    if (!formData.location) newErrors.location = "Location is required";
    return newErrors;
  };

  const handleWaRedirect = () => {
    const msg = encodeURIComponent("Hello Vira Sure Team, I'm interested in a Solar Site Survey at my Gwalior property.");
    window.open(`https://wa.me/${companyWa}?text=${msg}`, '_blank');
  };

  const handleCall = () => {
    window.open(`tel:+${companyWa}`, '_self');
  };

  const formattedValue = companyWa.startsWith('91') 
    ? `+91 ${companyWa.slice(2, 7)} ${companyWa.slice(7)}` 
    : companyWa;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const existingLeads = JSON.parse(localStorage.getItem('vira_sure_leads') || '[]');
      const newLead = {
        id: Date.now(),
        name: formData.name,
        phone: '91' + formData.phone,
        location: formData.location,
        status: 'New',
        date: new Date().toISOString().split('T')[0]
      };
      localStorage.setItem('vira_sure_leads', JSON.stringify([newLead, ...existingLeads]));

      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', location: '', bill: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-black text-gray-900 mb-6">Free Solar Site Survey</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Our Gwalior-based engineers will visit your roof to provide a detailed technical feasibility report. No strings attached.
            </p>
            
            <div className="space-y-6">
              <button 
                onClick={handleCall}
                className="w-full flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all text-left group"
              >
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 004.516 4.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Call Experts</p>
                  <p className="text-gray-600">{formattedValue}</p>
                </div>
              </button>

              <button 
                onClick={handleWaRedirect}
                className="w-full flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all text-left group"
              >
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.558 0 11.894-5.335 11.897-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">WhatsApp Us</p>
                  <p className="text-gray-600">Instant Response</p>
                </div>
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 relative">
            {!submitted ? (
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
                <div className="col-span-1">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className={`w-full p-4 bg-gray-50 border ${errors.name ? 'border-red-500' : 'border-gray-200'} rounded-2xl focus:ring-2 focus:ring-yellow-500 outline-none transition-all`}
                    placeholder="Enter your name" 
                  />
                  {errors.name && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-wider">{errors.name}</p>}
                </div>
                <div className="col-span-1">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    maxLength={10}
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})}
                    className={`w-full p-4 bg-gray-50 border ${errors.phone ? 'border-red-500' : 'border-gray-200'} rounded-2xl focus:ring-2 focus:ring-yellow-500 outline-none transition-all`}
                    placeholder="10-digit mobile" 
                  />
                  {errors.phone && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase tracking-wider">{errors.phone}</p>}
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Location in Gwalior</label>
                  <input 
                    type="text" 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className={`w-full p-4 bg-gray-50 border ${errors.location ? 'border-red-500' : 'border-gray-200'} rounded-2xl focus:ring-2 focus:ring-yellow-500 outline-none transition-all`}
                    placeholder="e.g. DD Nagar, City Center" 
                  />
                </div>
                <div className="col-span-2">
                  <button 
                    disabled={loading}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-black py-5 rounded-2xl shadow-xl transition-all transform hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-3"
                  >
                    {loading ? (
                      <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                    ) : (
                      <>Book Site Survey <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-8">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-3">Survey Scheduled!</h3>
                <p className="text-gray-500 mb-8 max-w-xs mx-auto">Vira Sure engineers have been notified. We will call you on <b>+91 {formData.phone}</b> shortly.</p>
                <button onClick={() => setSubmitted(false)} className="text-yellow-600 font-black hover:underline text-sm tracking-wider uppercase">Submit Another Location</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const LoginModal = ({ onLogin, onCancel }: { onLogin: () => void; onCancel: () => void }) => {
  const [pass, setPass] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === 'Jadon@5787') {
      sessionStorage.setItem('vira_admin_auth', 'true');
      onLogin();
    } else {
      setError(true);
      setPass('');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-950/80 backdrop-blur-md">
      <div className="bg-white rounded-[40px] p-10 max-w-md w-full shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] border border-gray-100">
        <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center text-white mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
        </div>
        <h3 className="text-2xl font-black text-gray-900 mb-2">Vira Admin Portal</h3>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">Authorization required to access Gwalior lead database and ROI analytics.</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input 
              type="password" 
              autoFocus
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className={`w-full p-5 bg-gray-50 border-2 ${error ? 'border-red-500 shake' : 'border-gray-100'} rounded-2xl outline-none focus:border-yellow-500 transition-all font-mono`}
              placeholder="Portal Password"
            />
          </div>
          {error && <p className="text-xs text-red-500 font-bold uppercase tracking-widest text-center animate-bounce">Access Denied</p>}
          <div className="flex gap-4">
            <button type="button" onClick={onCancel} className="flex-1 py-4 text-sm font-bold text-gray-500 hover:bg-gray-50 rounded-2xl transition-all">Cancel</button>
            <button type="submit" className="flex-[2] py-4 bg-gray-900 text-white text-sm font-black rounded-2xl shadow-xl hover:bg-gray-800 hover:-translate-y-1 active:translate-y-0 transition-all">Enter Dashboard</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('vira_admin_auth') === 'true') {
      setIsAdminMode(true);
    }
  }, []);

  if (isAdminMode) {
    return <AdminDashboard onExit={() => {
      sessionStorage.removeItem('vira_admin_auth');
      setIsAdminMode(false);
    }} />;
  }

  return (
    <Layout>
      <Hero />
      <TrustSection />
      <Calculator />
      <EligibilityChecker />
      <RoofAreaChecker />
      <ServicesSection />
      <SubsidySection />
      
      <section id="projects" className="py-24 bg-gray-900 text-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-yellow-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Success Stories</div>
          <h2 className="text-4xl sm:text-5xl font-black mb-16">Preferred by Gwalior Homeowners</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white/5 p-10 rounded-[32px] border border-white/10 text-left hover:border-yellow-500/50 transition-all duration-500 group">
                <div className="flex gap-1 text-yellow-400 mb-6 group-hover:scale-110 transition-transform origin-left">
                  {[1,2,3,4,5].map(s => <svg key={s} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                </div>
                <p className="text-lg text-gray-300 leading-relaxed italic mb-8">"Vira Sure managed the entire MPEB net-metering process. I didn't have to visit a single office. My bills are now ₹0."</p>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-gray-700 border-2 border-white/20 overflow-hidden shadow-lg">
                     <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="Customer" className="w-full h-full object-cover" />
                   </div>
                   <div>
                     <p className="text-sm font-bold tracking-wide">Resident • {['City Center', 'Lashkar', 'DD Nagar'][i-1]}</p>
                     <p className="text-xs text-gray-500 font-medium">5kW Installation</p>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
      
      <div className="bg-gray-100 py-6 text-center">
        <button 
          aria-label="Admin Portal"
          onClick={() => setIsAuthenticating(true)}
          className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] hover:text-gray-900 transition-colors py-2 px-4 rounded-lg"
        >
          &bull; Vira Staff Access &bull;
        </button>
      </div>

      {isAuthenticating && (
        <LoginModal 
          onLogin={() => {
            setIsAuthenticating(false);
            setIsAdminMode(true);
          }}
          onCancel={() => setIsAuthenticating(false)}
        />
      )}

      <Chatbot />
    </Layout>
  );
};

export default App;
