
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { DEFAULT_SYSTEM_CONFIG } from '../constants';

interface AdminProps {
  onExit: () => void;
}

interface Lead {
  id: number;
  name: string;
  phone: string;
  location: string;
  status: string;
  date: string;
}

const AdminDashboard: React.FC<AdminProps> = ({ onExit }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'cms-projects' | 'chatbot' | 'settings'>('overview');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [adminWaNumber, setAdminWaNumber] = useState(DEFAULT_SYSTEM_CONFIG.adminWaNumber);
  const [adminAddress, setAdminAddress] = useState(DEFAULT_SYSTEM_CONFIG.officeAddress);
  const [geminiApiKey, setGeminiApiKey] = useState(DEFAULT_SYSTEM_CONFIG.geminiApiKey);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // Load leads and config from localStorage
  useEffect(() => {
    const savedLeads = JSON.parse(localStorage.getItem('vira_sure_leads') || '[]');
    setLeads(savedLeads);

    const config = JSON.parse(localStorage.getItem('vira_system_config') || '{}');
    if (config.adminWaNumber) setAdminWaNumber(config.adminWaNumber);
    if (config.officeAddress) setAdminAddress(config.officeAddress);
    if (config.geminiApiKey) setGeminiApiKey(config.geminiApiKey);
  }, []);

  const handleSaveSettings = () => {
    const config = { 
      adminWaNumber, 
      officeAddress: adminAddress,
      geminiApiKey
    };
    localStorage.setItem('vira_system_config', JSON.stringify(config));
    setSaveStatus('Settings Saved Successfully!');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const updateLeadStatus = (id: number, newStatus: string) => {
    const updated = leads.map(l => l.id === id ? { ...l, status: newStatus } : l);
    setLeads(updated);
    localStorage.setItem('vira_sure_leads', JSON.stringify(updated));
  };

  const deleteLead = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this lead?")) return;
    const filtered = leads.filter(l => l.id !== id);
    setLeads(filtered);
    localStorage.setItem('vira_sure_leads', JSON.stringify(filtered));
  };

  const openWhatsApp = (phone: string, name: string) => {
    const message = encodeURIComponent(`Hello ${name}, this is Vira Sure Solar. We noticed you're interested in Rooftop Solar. Let's schedule your site visit!`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const triggerKeyPicker = async () => {
    if ((window as any).aistudio?.openSelectKey) {
      await (window as any).aistudio.openSelectKey();
      // Platform handles resetting the env variable automatically
      setSaveStatus('System API Key selection triggered.');
    } else {
      alert("Platform key picker not available in this environment.");
    }
  };

  const analyticsData = [
    { day: 'Mon', calculations: 45, leads: 12 },
    { day: 'Tue', calculations: 52, leads: 15 },
    { day: 'Wed', calculations: 38, leads: 8 },
    { day: 'Thu', calculations: 65, leads: 22 },
    { day: 'Fri', calculations: 48, leads: 14 },
    { day: 'Sat', calculations: 70, leads: 25 },
    { day: 'Sun', calculations: 85, leads: 30 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Live Database', value: leads.length, color: 'bg-blue-600' },
                { label: 'Calculator Usage', value: '1,402', color: 'bg-purple-600' },
                { label: 'Project Sites', value: '28', color: 'bg-green-600' },
                { label: 'Active ROI', value: '9.2%', color: 'bg-yellow-500' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all">
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                  <p className="text-4xl font-black mt-2 text-gray-900">{stat.value}</p>
                  <div className={`h-1.5 w-10 rounded-full mt-6 ${stat.color}`}></div>
                </div>
              ))}
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-black mb-8">Traffic vs. Conversion</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                    <Line type="monotone" dataKey="calculations" stroke="#8b5cf6" strokeWidth={4} dot={false} activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="leads" stroke="#10b981" strokeWidth={4} dot={false} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );

      case 'leads':
        return (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-500">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
              <div>
                <h3 className="text-xl font-black">Lead Pipeline</h3>
                <p className="text-sm text-gray-500 mt-1">Gwalior Residential & Commercial database</p>
              </div>
              <div className="flex gap-4">
                <span className="flex items-center gap-2 text-xs font-bold text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> Live Storage
                </span>
                <button className="bg-gray-900 text-white text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-gray-800 transition-all">Export CSV</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 text-gray-400 text-[10px] font-black uppercase tracking-[0.15em]">
                    <th className="px-8 py-5">Customer Info</th>
                    <th className="px-8 py-5">Gwalior Area</th>
                    <th className="px-8 py-5">Progress</th>
                    <th className="px-8 py-5 text-center">Communicate</th>
                    <th className="px-8 py-5 text-right">Settings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {leads.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-8 py-20 text-center text-gray-400 font-medium">No leads in database yet.</td>
                    </tr>
                  ) : leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <p className="font-bold text-gray-900">{lead.name}</p>
                        <p className="text-xs text-gray-400 mt-1">+{lead.phone}</p>
                      </td>
                      <td className="px-8 py-6 text-sm text-gray-600 font-medium">{lead.location}</td>
                      <td className="px-8 py-6">
                        <select 
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                          className={`text-[10px] font-black uppercase px-4 py-2 rounded-full outline-none appearance-none cursor-pointer border-2 transition-all ${
                            lead.status === 'Installed' ? 'bg-green-50 text-green-700 border-green-100 hover:border-green-300' :
                            lead.status === 'Surveyed' ? 'bg-blue-50 text-blue-700 border-blue-100 hover:border-blue-300' :
                            lead.status === 'Contacted' ? 'bg-yellow-50 text-yellow-700 border-yellow-100 hover:border-yellow-300' :
                            'bg-gray-50 text-gray-700 border-gray-100 hover:border-gray-300'
                          }`}
                        >
                          <option value="New">New Lead</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Surveyed">Site Surveyed</option>
                          <option value="Installed">Installed</option>
                        </select>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex justify-center">
                          <button 
                            onClick={() => openWhatsApp(lead.phone, lead.name)}
                            className="p-3 bg-[#25D366] text-white rounded-2xl hover:scale-110 active:scale-95 shadow-lg shadow-green-100 transition-all"
                            title="Instant WhatsApp"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.558 0 11.894-5.335 11.897-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                          </button>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button 
                          onClick={() => deleteLead(lead.id)}
                          className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-8 animate-in fade-in zoom-in duration-300">
            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 max-w-2xl">
              <h3 className="text-2xl font-black mb-8">System Configuration</h3>
              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Admin Alert Number (WA)</label>
                  <input 
                    type="text"
                    value={adminWaNumber}
                    onChange={(e) => setAdminWaNumber(e.target.value)}
                    className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-yellow-500 outline-none transition-all font-mono"
                    placeholder="919876543210"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Office Address</label>
                  <textarea 
                    value={adminAddress}
                    onChange={(e) => setAdminAddress(e.target.value)}
                    className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-yellow-500 outline-none transition-all resize-none h-32"
                    placeholder="Full office address..."
                  />
                </div>

                <div className="p-6 bg-yellow-50 rounded-3xl border border-yellow-100">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center text-white shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-yellow-800">Global Sync</h4>
                      <p className="text-sm text-yellow-700 mt-1">Changes made here will update the contact number and address in the Footer, Contact section, and AI Chatbot instantly.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 max-w-2xl">
              <h3 className="text-2xl font-black mb-8">AI Configuration</h3>
              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Gemini AI API Key (Custom)</label>
                  <input 
                    type="password"
                    value={geminiApiKey}
                    onChange={(e) => setGeminiApiKey(e.target.value)}
                    className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-yellow-500 outline-none transition-all font-mono"
                    placeholder="Enter manual API key..."
                  />
                  <p className="mt-3 text-[10px] text-gray-400 font-bold uppercase leading-relaxed">
                    Leave blank to use the default system key. Manual keys bypass global rate limits.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-gray-100"></div>
                  <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">OR</span>
                  <div className="flex-1 h-px bg-gray-100"></div>
                </div>

                <button 
                  onClick={triggerKeyPicker}
                  className="w-full py-5 bg-blue-50 text-blue-600 font-black rounded-2xl border-2 border-blue-100 hover:bg-blue-100 transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                  Select System API Key
                </button>
              </div>
            </div>

            <div className="max-w-2xl">
              {saveStatus && (
                <p className="text-sm text-green-600 font-bold mb-4 animate-in fade-in slide-in-from-top-2 text-center">{saveStatus}</p>
              )}
              <button 
                onClick={handleSaveSettings}
                className="w-full py-5 bg-gray-900 text-white font-black rounded-2xl shadow-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                Apply & Save All Settings
              </button>
            </div>
          </div>
        );

      default:
        return <div className="p-20 text-center text-gray-400 font-black tracking-widest uppercase">Development In Progress</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      <aside className="w-72 bg-gray-950 text-white flex flex-col p-6 sticky top-0 h-screen">
        <div className="mb-12 flex items-center gap-3 px-4">
          <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center text-gray-950 font-black text-xl shadow-lg shadow-yellow-500/20">V</div>
          <span className="font-black text-lg tracking-tighter uppercase">Vira Staff</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          {[
            { id: 'overview', label: 'Dashboard', icon: 'M4 6h16M4 12h16M4 18h16' },
            { id: 'leads', label: 'Lead Pipeline', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0' },
            { id: 'cms-projects', label: 'Site Gallery', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14' },
            { id: 'settings', label: 'System Config', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id ? 'bg-yellow-500 text-gray-950 font-black shadow-xl shadow-yellow-500/10' : 'text-gray-500 hover:bg-white/5'
              }`}
            >
              <svg className={`w-5 h-5 ${activeTab === item.id ? 'text-gray-950' : 'group-hover:text-yellow-500 transition-colors'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={item.icon} /></svg>
              <span className="text-sm tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <button 
          onClick={onExit}
          className="mt-auto w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-red-400 hover:bg-red-500/10 font-bold transition-all group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4" /></svg>
          <span className="text-sm">Sign Out</span>
        </button>
      </aside>

      <main className="flex-1 p-12 overflow-y-auto max-w-7xl">
        <header className="flex justify-between items-center mb-16">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter capitalize">{activeTab === 'overview' ? 'Live Analytics' : activeTab.replace('-', ' ')}</h2>
            <p className="text-gray-400 font-medium mt-1">Regional Solar Data Hub &bull; Gwalior, MP</p>
          </div>
          <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-gray-100 shadow-sm">
            <div className="text-right">
              <p className="text-xs font-black text-gray-900">Admin Staff</p>
              <p className="text-[10px] text-green-500 font-bold uppercase">Online</p>
            </div>
            <img src="https://i.pravatar.cc/150?u=staff-vira" className="w-10 h-10 rounded-xl object-cover" alt="Admin" />
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;
