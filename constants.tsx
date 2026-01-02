
import React from 'react';

export const SOLAR_CONSTANTS = {
  COST_PER_KW: 55000, // Average cost per kW in INR
  ENERGY_PER_KW_DAILY: 4, // Average units generated per kW per day
  PANEL_WATTAGE: 550, // Individual panel wattage
  AREA_PER_KW: 100, // Square feet per kW
  MAX_SUBSIDY_3KW: 78000,
  SUBSIDY_1KW: 30000,
  SUBSIDY_2KW: 60000,
};

export const DEFAULT_SYSTEM_CONFIG = {
  adminWaNumber: '919826012345',
  supportEmail: 'contact@virasure.com',
  officeAddress: '123 Solar Plaza, City Center, Gwalior, MP 474011',
  geminiApiKey: ''
};

export const SERVICES = [
  {
    title: 'Residential Rooftop',
    description: 'Transform your home into a powerhouse. Benefit from PM Surya Ghar subsidies.',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
  },
  {
    title: 'Commercial Solar',
    description: 'Reduce operational costs and improve your ESG rating with high-efficiency commercial setups.',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
  },
  {
    title: 'Industrial Solutions',
    description: 'Large scale MW projects with net metering and open access consultation.',
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
  }
];

export const TRUST_BADGES = [
  { name: 'MNRE Listed', logo: 'https://picsum.photos/seed/mnre/100/50' },
  { name: 'MPEB Approved', logo: 'https://picsum.photos/seed/mpeb/100/50' },
  { name: 'PM Surya Ghar Partner', logo: 'https://picsum.photos/seed/surya/100/50' }
];
