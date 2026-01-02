
import React, { useState, useEffect } from 'react';
import { DEFAULT_SYSTEM_CONFIG } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [config, setConfig] = useState(DEFAULT_SYSTEM_CONFIG);

  useEffect(() => {
    const savedConfig = JSON.parse(localStorage.getItem('vira_system_config') || '{}');
    setConfig(prev => ({ ...prev, ...savedConfig }));
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const formattedPhone = config.adminWaNumber.startsWith('91') 
    ? `+91 ${config.adminWaNumber.slice(2, 7)} ${config.adminWaNumber.slice(7)}` 
    : config.adminWaNumber;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-yellow-500 p-1.5 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.657 15.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM19.1 19.1a1 1 0 01-1.414 0l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 010 1.414z" /></svg>
              </div>
              <span className="text-xl font-black text-gray-900 tracking-tight">VIRA SURE</span>
            </div>

            <div className="hidden md:flex gap-8 items-center text-sm font-semibold text-gray-600">
              <button onClick={() => scrollToSection('services')} className="hover:text-yellow-600 transition-colors">Services</button>
              <button onClick={() => scrollToSection('calculator')} className="hover:text-yellow-600 transition-colors">Calculator</button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-yellow-600 transition-colors">Projects</button>
              <button onClick={() => scrollToSection('subsidy')} className="hover:text-yellow-600 transition-colors">Subsidy</button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-gray-900 text-white px-5 py-2.5 rounded-full hover:bg-gray-800 transition-all shadow-md"
              >
                Get Quotation
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 text-center">
            <button onClick={() => scrollToSection('services')} className="font-bold py-2">Services</button>
            <button onClick={() => scrollToSection('calculator')} className="font-bold py-2">Calculator</button>
            <button onClick={() => scrollToSection('projects')} className="font-bold py-2">Projects</button>
            <button onClick={() => scrollToSection('subsidy')} className="font-bold text-yellow-600 py-2">Subsidy Info</button>
            <button onClick={() => scrollToSection('contact')} className="bg-yellow-500 text-white py-3 rounded-lg font-bold">Contact Now</button>
          </div>
        )}
      </nav>

      <main className="flex-1">{children}</main>

      <footer className="bg-gray-900 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div>
              <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-yellow-400 rounded-full"></span>
                Vira Sure Pvt Ltd
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Empowering Gwalior with sustainable solar solutions. MNRE-listed vendor and trusted partner for PM Surya Ghar Yojana.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs text-gray-500">Quick Links</h5>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><button onClick={() => scrollToSection('root')} className="hover:text-white">About Us</button></li>
                <li><button onClick={() => scrollToSection('calculator')} className="hover:text-white">Calculator</button></li>
                <li><button onClick={() => scrollToSection('subsidy')} className="hover:text-white">Net Metering</button></li>
                <li><button className="hover:text-white">Privacy Policy</button></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs text-gray-500">Contact Us</h5>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <span>{config.officeAddress}</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 004.516 4.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <span>{formattedPhone}</span>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-wider text-xs text-gray-500">Newsletter</h5>
              <p className="text-sm text-gray-400 mb-4">Get solar tips & subsidy alerts.</p>
              <div className="flex">
                <input type="email" placeholder="Email" className="bg-gray-800 border-none rounded-l-lg p-2 text-sm w-full focus:ring-1 focus:ring-yellow-500" />
                <button className="bg-yellow-500 px-4 py-2 rounded-r-lg hover:bg-yellow-600 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-10 text-center text-sm text-gray-500">
            <p>&copy; 2024 Vira Sure Pvt Ltd. MNRE Listed | MPEB Approved. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
