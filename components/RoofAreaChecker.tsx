
import React, { useState, useRef, forwardRef } from 'react';
import { analyzeRoofImage } from '../services/gemini';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

interface LayoutProps {
  ownerName: string;
  location: string;
  dcrType: string;
  panelWattage: number;
  panelDim: { w: number, h: number }; // in mm
  roofDim: { l: number, w: number }; // in ft
  rows: number;
  cols: number;
  orientation: 'portrait' | 'landscape';
  capacity: number;
  direction: string;
  placement: 'front' | 'center' | 'back';
}

const PanelLayout = forwardRef<HTMLDivElement, LayoutProps>(({ 
  ownerName, 
  location, 
  dcrType, 
  panelWattage, 
  panelDim,
  roofDim,
  rows, 
  cols, 
  orientation, 
  capacity,
  direction,
  placement
}, ref) => {
  // Convert ft to mm for accurate scaling
  const roofW_mm = roofDim.w * 304.8;
  const roofL_mm = roofDim.l * 304.8;
  
  // Real panel dimensions based on orientation
  const isPortrait = orientation === 'portrait';
  const pW = isPortrait ? panelDim.w : panelDim.h;
  const pH = isPortrait ? panelDim.h : panelDim.w;
  
  const gap = 20; // 20mm gap between panels

  const arrayW = (cols * pW) + ((cols - 1) * gap);
  const arrayH = (rows * pH) + ((rows - 1) * gap);

  // Scaling factor for display (ensure it fits in SVG area)
  // We'll use the roof dimensions as the viewBox base
  const viewBoxW = roofW_mm;
  const viewBoxL = roofL_mm;

  // Placement logic
  const padding = 300; // 300mm (~1ft) safety margin from edges
  let startX = (viewBoxW - arrayW) / 2;
  let startY = (viewBoxL - arrayH) / 2; // Default center

  if (placement === 'front') {
    // "Front" typically means bottom edge (near the gutter)
    startY = viewBoxL - arrayH - padding;
  } else if (placement === 'back') {
    // "Back" typically means top edge (near the ridge)
    startY = padding;
  }

  // Handle cases where array is bigger than roof (though planning should prevent it)
  startX = Math.max(padding, startX);
  startY = Math.max(padding, startY);

  // Compass rotation mapping
  const directionRotation: Record<string, number> = {
    'North': 0, 'North-East': 45, 'East': 90, 'South-East': 135,
    'South': 180, 'South-West': 225, 'West': 270, 'North-West': 315
  };

  return (
    <div ref={ref} className="p-8 bg-white border border-gray-200 rounded-[32px] overflow-hidden shadow-sm">
      <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-100">
        <div>
          <h4 className="text-xl font-black text-gray-900">Solar Technical Layout</h4>
          <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">
            {location || 'Gwalior Site'} &bull; {ownerName || 'Valued Customer'}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Direction</p>
            <p className="text-sm font-black text-gray-900">{direction}</p>
          </div>
          <div className="w-10 h-10 relative">
             <svg viewBox="0 0 100 100" className="w-full h-full transform transition-transform duration-500" style={{ transform: `rotate(${directionRotation[direction] || 0}deg)` }}>
                <circle cx="50" cy="50" r="45" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                <path d="M50 10 L60 50 L50 90 L40 50 Z" fill="#ef4444" />
                <text x="50" y="25" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1f2937">N</text>
             </svg>
          </div>
        </div>
      </div>
      
      <div className="relative aspect-video flex flex-col items-center justify-center bg-gray-50 rounded-2xl p-8 overflow-hidden border border-gray-100">
        {/* Roof Dimension Labels */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-2">
          <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest bg-white/80 px-2 py-0.5 rounded">Roof Width: {roofDim.w} ft</span>
        </div>
        <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90">
          <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest bg-white/80 px-2 py-0.5 rounded">Roof Length: {roofDim.l} ft</span>
        </div>

        <svg 
          viewBox={`0 0 ${viewBoxW} ${viewBoxL}`} 
          className="max-h-full max-w-full drop-shadow-2xl"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Roof Area Representation */}
          <rect width={viewBoxW} height={viewBoxL} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="40" rx="100" />
          
          {/* Array Container */}
          <g transform={`translate(${startX}, ${startY})`}>
            {Array.from({ length: rows }).map((_, r) => (
              Array.from({ length: cols }).map((_, c) => (
                <g key={`${r}-${c}`} transform={`translate(${c * (pW + gap)}, ${r * (pH + gap)})`}>
                  <rect 
                    width={pW} 
                    height={pH} 
                    className="fill-blue-600 stroke-blue-900" 
                    strokeWidth="10"
                    rx="10"
                  />
                  {/* Grid lines on panel for aesthetic detail */}
                  <line x1={0} y1={pH/2} x2={pW} y2={pH/2} stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
                  <line x1={pW/2} y1={0} x2={pW/2} y2={pH} stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
                </g>
              ))
            ))}
          </g>
        </svg>

        {/* Info Overlays */}
        <div className="absolute bottom-4 left-4 flex flex-col gap-1">
          <div className="bg-gray-900 text-white text-[8px] font-black px-3 py-1 rounded-md uppercase tracking-widest shadow-lg">
             Position: {placement}
          </div>
          <div className="bg-blue-600 text-white text-[8px] font-black px-3 py-1 rounded-md uppercase tracking-widest shadow-lg">
             Array Size: {Math.round(arrayW/304.8)}' x {Math.round(arrayH/304.8)}'
          </div>
        </div>
        
        <div className="absolute bottom-4 right-4 text-[7px] font-bold text-gray-400 uppercase tracking-[0.2em] italic">
           Scale Accuracy: Engineering Grade Simulation
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-black text-gray-400 uppercase mb-1">System Specs</p>
          <p className="text-xs font-black text-gray-900">{capacity} kW &bull; {rows*cols} Panels</p>
          <p className="text-[8px] text-gray-500 font-bold uppercase">{dcrType} Modules</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Panel Footprint</p>
          <p className="text-xs font-black text-gray-900">{panelDim.h}x{panelDim.w}mm</p>
          <p className="text-[8px] text-gray-500 font-bold uppercase">{panelWattage}W Rating</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Roof Usage</p>
          <p className="text-xs font-black text-gray-900">{Math.round((arrayW * arrayH) / (304.8 * 304.8))} / {roofDim.l * roofDim.w} SqFt</p>
          <p className="text-[8px] text-gray-500 font-bold uppercase">~{Math.round(((arrayW * arrayH) / (roofW_mm * roofL_mm)) * 100)}% Coverage</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Grid Config</p>
          <p className="text-xs font-black text-gray-900">{rows}R x {cols}C</p>
          <p className="text-[8px] text-gray-500 font-bold uppercase">{orientation}</p>
        </div>
      </div>

      <div className="mt-6 flex justify-between items-end opacity-40 border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2">
          <div className="bg-yellow-500 p-1 rounded-md">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.657 15.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM19.1 19.1a1 1 0 01-1.414 0l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 010 1.414z" /></svg>
          </div>
          <span className="text-[10px] font-black tracking-tighter text-gray-950 uppercase">Vira Sure Pvt Ltd</span>
        </div>
        <p className="text-[7px] font-bold text-gray-500 italic">Gwalior Solar Technical Report &bull; AI Simulated</p>
      </div>
    </div>
  );
});

PanelLayout.displayName = 'PanelLayout';

const RoofAreaChecker: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);
  const [showLayout, setShowLayout] = useState(false);
  
  // Advanced Manual Inputs
  const [manualInputs, setManualInputs] = useState({
    ownerName: '',
    location: '',
    roofLength: '40',
    roofWidth: '25',
    capacity: '5',
    dcrType: 'DCR',
    panelWattage: '550',
    orientation: 'portrait' as 'portrait' | 'landscape',
    direction: 'South',
    placement: 'center' as 'front' | 'center' | 'back'
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);

  // Panel size lookup (approximate mm for different wattages)
  const getPanelDim = (wattage: string) => {
    switch(wattage) {
      case '330': return { w: 992, h: 1640 };
      case '440': return { w: 1134, h: 1910 };
      case '550': return { w: 1134, h: 2278 };
      case '590': return { w: 1134, h: 2465 };
      default: return { w: 1134, h: 2278 };
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        setImage(reader.result as string);
        runAnalysis(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async (base64: string) => {
    setIsProcessing(true);
    setShowLayout(false);
    const result = await analyzeRoofImage(base64);
    if (result) {
      setAnalysis(result);
      const side = Math.sqrt(result.estimatedArea || 1000);
      setManualInputs(prev => ({
        ...prev,
        roofLength: Math.round(side).toString(),
        roofWidth: Math.round(side).toString(),
        capacity: result.recommendedKw?.toString() || '5'
      }));
    }
    setIsProcessing(false);
  };

  const calculateFromManual = () => {
    const length = parseFloat(manualInputs.roofLength) || 0;
    const width = parseFloat(manualInputs.roofWidth) || 0;
    const capacityValue = parseFloat(manualInputs.capacity) || (length * width / 100);
    const wattage = parseInt(manualInputs.panelWattage);
    
    // Logic: Total panels needed for capacity
    const totalPanels = Math.ceil((capacityValue * 1000) / wattage);
    
    // Simple grid layout based on total panels
    const roofRatio = length / width;
    const cols = Math.ceil(Math.sqrt(totalPanels / roofRatio));
    const rows = Math.ceil(totalPanels / cols);
    
    setAnalysis({
      estimatedArea: length * width,
      recommendedKw: capacityValue,
      suitability: 'Manual Configuration',
      reasoning: `Technical layout configured for ${manualInputs.ownerName || 'client'} at ${manualInputs.location || 'site'}. Array placed at ${manualInputs.placement} position using ${manualInputs.panelWattage}W modules.`,
      obstructions: [],
      suggestedLayout: {
        rows: rows || 1,
        cols: cols || 1,
        orientation: manualInputs.orientation
      }
    });
    setShowLayout(false);
  };

  const downloadPDF = async () => {
    if (!layoutRef.current) return;
    setIsExporting(true);
    
    try {
      const canvas = await html2canvas(layoutRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
      pdf.save(`ViraSure_Solar_Layout_${manualInputs.ownerName || 'Site'}.pdf`);
    } catch (err) {
      console.error("PDF Export failed:", err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section id="roof-checker" className="py-24 bg-gray-50 scroll-mt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Technical Engineering</div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">AI Roof Area & <span className="text-blue-600">Layout Engine</span></h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">Precision panel placement and shadow analysis. Get a complete technical schematic for your Gwalior rooftop.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Controls Panel */}
          <div className="bg-white p-8 md:p-10 rounded-[40px] shadow-sm border border-gray-100">
            <h3 className="text-2xl font-black text-gray-900 mb-8">Site Parameters</h3>
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative h-40 border-4 border-dashed rounded-[32px] flex flex-col items-center justify-center transition-all cursor-pointer group mb-8 ${
                image ? 'border-blue-200' : 'border-gray-100 hover:border-blue-400 hover:bg-blue-50'
              }`}
            >
              {image ? (
                <img src={image} className="absolute inset-0 w-full h-full object-cover rounded-[28px] opacity-20" alt="Roof Preview" />
              ) : null}
              
              <div className="relative z-10 flex flex-col items-center p-6 text-center">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <p className="font-bold text-gray-900 text-xs">Scan Roof Image (Auto Detect)</p>
              </div>
              
              {isProcessing && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-[28px] z-20">
                  <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-3"></div>
                  <p className="text-blue-600 font-black animate-pulse uppercase tracking-widest text-[9px]">Analyzing Space</p>
                </div>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileUpload} 
            />

            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Owner Name</label>
                  <input 
                    type="text"
                    value={manualInputs.ownerName}
                    onChange={(e) => setManualInputs({...manualInputs, ownerName: e.target.value})}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Location</label>
                  <input 
                    type="text"
                    value={manualInputs.location}
                    onChange={(e) => setManualInputs({...manualInputs, location: e.target.value})}
                    placeholder="e.g. City Center, Gwalior"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Roof Length (ft)</label>
                  <input 
                    type="number"
                    value={manualInputs.roofLength}
                    onChange={(e) => setManualInputs({...manualInputs, roofLength: e.target.value})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Roof Width (ft)</label>
                  <input 
                    type="number"
                    value={manualInputs.roofWidth}
                    onChange={(e) => setManualInputs({...manualInputs, roofWidth: e.target.value})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Compass Facing</label>
                  <select 
                    value={manualInputs.direction}
                    onChange={(e) => setManualInputs({...manualInputs, direction: e.target.value})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  >
                    <option>North</option>
                    <option>North-East</option>
                    <option>East</option>
                    <option>South-East</option>
                    <option>South</option>
                    <option>South-West</option>
                    <option>West</option>
                    <option>North-West</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Array Placement</label>
                  <select 
                    value={manualInputs.placement}
                    onChange={(e) => setManualInputs({...manualInputs, placement: e.target.value as any})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  >
                    <option value="front">Front (Gutter Side)</option>
                    <option value="center">Center Roof</option>
                    <option value="back">Back (Ridge Side)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Capacity (kW)</label>
                  <input 
                    type="number"
                    value={manualInputs.capacity}
                    onChange={(e) => setManualInputs({...manualInputs, capacity: e.target.value})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Module</label>
                  <select 
                    value={manualInputs.panelWattage}
                    onChange={(e) => setManualInputs({...manualInputs, panelWattage: e.target.value})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  >
                    <option value="330">330W Poly</option>
                    <option value="440">440W Mono</option>
                    <option value="550">550W Half-Cut</option>
                    <option value="590">590W Bi-facial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Orientation</label>
                  <select 
                    value={manualInputs.orientation}
                    onChange={(e) => setManualInputs({...manualInputs, orientation: e.target.value as any})}
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm"
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={calculateFromManual}
                className="w-full bg-gray-900 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-gray-800 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                Generate Technical Layout
              </button>
            </div>
          </div>

          {/* Visualization Panel */}
          <div className="relative lg:sticky lg:top-24 h-full">
            {!analysis && !isProcessing ? (
              <div className="h-full min-h-[600px] flex flex-col items-center justify-center bg-gray-100/50 border-4 border-dashed border-gray-200 rounded-[40px] text-gray-300 p-12 text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 opacity-50">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
                </div>
                <h4 className="font-black uppercase tracking-widest text-[10px] mb-2 text-gray-400">Layout Visualization</h4>
                <p className="text-[10px] max-w-[200px] leading-relaxed uppercase font-bold tracking-wider">Site specific solar modeling will appear here.</p>
              </div>
            ) : (
              <div className="bg-gray-900 rounded-[40px] p-6 md:p-8 text-white shadow-2xl h-full animate-in slide-in-from-right duration-500 flex flex-col min-h-[600px]">
                <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
                  <div>
                    <h3 className="text-lg font-black tracking-tight">Technical Simulation</h3>
                    <p className="text-[8px] text-blue-400 font-bold uppercase tracking-[0.2em] mt-1">Vira Sure Engineering Engine</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setShowLayout(!showLayout)}
                      className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-[0.1em] transition-all shadow-lg ${
                        showLayout ? 'bg-white text-gray-900' : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {showLayout ? 'Parameters' : 'Show Layout'}
                    </button>
                    {showLayout && (
                      <button 
                        onClick={downloadPDF}
                        disabled={isExporting}
                        className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-all border border-white/10 disabled:opacity-50"
                      >
                        {isExporting ? (
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        )}
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                  {!showLayout ? (
                    <div className="space-y-6 animate-in fade-in duration-300">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-5 rounded-[24px] border border-white/10">
                          <p className="text-gray-400 text-[8px] font-black uppercase tracking-widest mb-1">Total Area</p>
                          <p className="text-xl font-black text-white">{analysis?.estimatedArea} <span className="text-[9px] font-medium text-gray-500">Sq Ft</span></p>
                        </div>
                        <div className="bg-white/5 p-5 rounded-[24px] border border-white/10">
                          <p className="text-gray-400 text-[8px] font-black uppercase tracking-widest mb-1">Proposed Size</p>
                          <p className="text-xl font-black text-yellow-400">{analysis?.recommendedKw} <span className="text-[9px] font-medium text-gray-500">kW</span></p>
                        </div>
                      </div>

                      <div className="p-6 bg-white/5 rounded-[28px] border border-white/10">
                        <p className="text-[9px] font-black uppercase tracking-widest text-blue-400 mb-2">Technical Summary</p>
                        <p className="text-xs text-gray-400 leading-relaxed font-medium">{analysis?.reasoning}</p>
                      </div>

                      <div className="bg-blue-600/10 p-5 rounded-[24px] border border-blue-500/20">
                        <p className="text-blue-400 text-[8px] font-black uppercase tracking-widest mb-1">Selected Equipment</p>
                        <p className="text-xs font-bold text-white">{manualInputs.panelWattage}W {manualInputs.dcrType} High-Efficiency Modules</p>
                        <p className="text-[9px] text-blue-300/60 mt-1 font-black uppercase tracking-wider">Tier-1 Guaranteed Supply</p>
                      </div>
                    </div>
                  ) : (
                    <div className="animate-in fade-in zoom-in duration-300">
                      <div className="text-gray-900 overflow-hidden rounded-[24px]">
                        <PanelLayout 
                          ref={layoutRef}
                          ownerName={manualInputs.ownerName}
                          location={manualInputs.location}
                          dcrType={manualInputs.dcrType}
                          panelWattage={parseInt(manualInputs.panelWattage)}
                          panelDim={getPanelDim(manualInputs.panelWattage)}
                          roofDim={{ l: parseFloat(manualInputs.roofLength), w: parseFloat(manualInputs.roofWidth) }}
                          rows={analysis?.suggestedLayout?.rows || 1} 
                          cols={analysis?.suggestedLayout?.cols || 1} 
                          orientation={analysis?.suggestedLayout?.orientation || 'portrait'}
                          capacity={analysis?.recommendedKw || 1}
                          direction={manualInputs.direction}
                          placement={manualInputs.placement}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-white/10 mt-4">
                  <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 active:scale-95 group"
                  >
                    Confirm Site Survey
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </button>
                  <p className="text-center text-[7px] text-gray-500 mt-3 uppercase font-bold tracking-[0.2em]">Validated by Vira Sure Regional Hub &bull; Madhya Pradesh</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoofAreaChecker;
