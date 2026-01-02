
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiChatResponse } from '../services/gemini';
import { ChatMessage } from '../types';

const SUGGESTED_FLOWS = [
  { label: 'How much solar do I need?', icon: '⚡' },
  { label: 'What subsidy will I get?', icon: '💰' },
  { label: 'Book site survey', icon: '📋' },
  { label: 'Talk to solar expert', icon: '👨‍🔧' },
];

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: "Namaste! 🙏 I'm your Vira Solar Mitra. How can I help you switch to clean energy in Gwalior today?", 
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (customInput?: string) => {
    const textToSend = customInput || input;
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Format history for Gemini API
    const history = messages.map(m => ({
      role: m.role === 'user' ? 'user' as const : 'model' as const,
      parts: [{ text: m.content }]
    }));
    history.push({ role: 'user', parts: [{ text: textToSend }] });

    const responseText = await getGeminiChatResponse(history);
    
    const aiMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseText || "I'm sorry, I'm having trouble connecting. Please try again.",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);

    // Check if AI confirmed a lead capture (Simulation)
    if (responseText?.toLowerCase().includes("dhanyawad") || responseText?.toLowerCase().includes("survey schedule")) {
      // In a real app, we might trigger a tracking event or save a lead status here
      console.log("Potential lead captured by chatbot");
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.2)] w-[350px] md:w-[400px] h-[600px] flex flex-col border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-gray-900 text-white p-6 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center text-gray-900 font-black">
                  V
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-gray-900 rounded-full"></div>
              </div>
              <div>
                <h3 className="font-black text-sm tracking-tight">Solar Mitra AI</h3>
                <p className="text-[10px] text-yellow-400 font-bold uppercase tracking-widest">Expert Assistant</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-[24px] p-4 text-sm leading-relaxed shadow-sm transition-all ${
                  m.role === 'user' 
                    ? 'bg-yellow-500 text-gray-900 font-bold rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 rounded-[20px] rounded-tl-none p-4 shadow-sm">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggested Flows (Quick Actions) */}
          {messages.length < 5 && !isTyping && (
            <div className="px-6 py-2 flex flex-wrap gap-2 bg-gray-50/50 shrink-0">
              {SUGGESTED_FLOWS.map((flow) => (
                <button
                  key={flow.label}
                  onClick={() => handleSend(flow.label)}
                  className="text-[11px] font-bold bg-white border border-gray-200 px-3 py-2 rounded-full hover:border-yellow-400 hover:text-yellow-600 transition-all flex items-center gap-1.5 shadow-sm"
                >
                  <span>{flow.icon}</span> {flow.label}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-gray-100 shrink-0">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type in Hindi or English..."
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-5 pr-14 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all font-medium"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-2 bottom-2 w-10 h-10 bg-yellow-500 text-gray-900 rounded-xl flex items-center justify-center hover:bg-yellow-600 active:scale-90 transition-all disabled:opacity-50 disabled:bg-gray-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </button>
            </div>
            <p className="text-[9px] text-gray-400 text-center mt-3 font-bold uppercase tracking-widest">Powered by Vira Sure Solar Intelligence</p>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative"
          aria-label="Open Solar Chatbot"
        >
          <div className="absolute -inset-2 bg-yellow-400/30 rounded-full blur-xl group-hover:bg-yellow-400/50 transition-all"></div>
          <div className="bg-gray-900 text-white w-16 h-16 rounded-3xl shadow-2xl flex items-center justify-center hover:bg-yellow-500 hover:text-gray-900 transition-all transform hover:-translate-y-2 relative z-10">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <div className="absolute -top-1 -right-1 bg-yellow-500 text-gray-900 text-[10px] font-black px-2 py-0.5 rounded-full border-2 border-white animate-bounce">
              HI
            </div>
          </div>
        </button>
      )}
    </div>
  );
};

export default Chatbot;
