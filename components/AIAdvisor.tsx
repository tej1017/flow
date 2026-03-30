import React, { useState, useRef, useEffect } from 'react';
import { Developer, ChatMessage } from '../types';
import { Send, FileText, Bot, User, Loader2 } from 'lucide-react';
import { generateAdvisorResponse } from '../services/aiService';
import ReactMarkdown from 'react-markdown';

interface AIAdvisorProps {
  developers: Developer[];
  onStartTrial: () => void;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ developers, onStartTrial }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessageToBot = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const responseText = await generateAdvisorResponse(developers, text);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 2).toString(),
        role: 'model',
        text: "I encountered an error while processing your request. Please check your connection and try again.",
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessageToBot(input);
    setInput('');
  };

  const triggerAudit = () => {
    sendMessageToBot("Run a comprehensive Team Health Audit. Provide a detailed breakdown of risks, burnout levels, and specific recommendations for task redistribution.");
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessageToBot(suggestion);
  };

  const suggestions = [
      "Who is most at risk of burnout?",
      "Analyze task delays for the backend team",
      "Suggest a redistribution for tasks",
      "Predict potential bottlenecks next week"
  ];

  return (
    <div className="p-10 space-y-12 max-w-7xl mx-auto h-[calc(100vh-2rem)] flex flex-col bg-white">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10 flex-shrink-0">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">AI Intelligence</span>
          <h1 className="text-5xl font-bold text-black tracking-tight uppercase leading-none">Advisor</h1>
          <p className="text-gray-500 mt-4 font-medium text-sm max-w-md">Interact with the behavior-aware intelligence layer for strategic team insights.</p>
        </div>
        <button onClick={triggerAudit} className="px-6 py-3 border border-black text-black text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-all flex items-center gap-3">
           <FileText size={14} /> Run Audit
        </button>
      </div>

      <div className="flex gap-12 flex-1 min-h-0">
         {/* Left Sidebar */}
         <div className="w-80 space-y-12 flex-shrink-0">
            <div className="space-y-6">
               <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Suggested Queries</h3>
               <div className="space-y-2">
                  {suggestions.map((s, i) => (
                      <button 
                        key={i} 
                        onClick={() => handleSuggestionClick(s)}
                        className="w-full text-left text-[11px] text-gray-500 font-bold uppercase tracking-widest p-4 bg-gray-50 hover:bg-black hover:text-white transition-all border border-transparent hover:border-black"
                      >
                        {s}
                      </button>
                  ))}
               </div>
            </div>

            <div className="space-y-6">
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Context</h3>
                <div className="space-y-4 text-[10px] font-bold uppercase tracking-widest">
                  <div className="flex justify-between border-b border-gray-50 pb-3">
                     <span className="text-gray-300">Team Size</span>
                     <span className="text-black">{developers.length}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-50 pb-3">
                     <span className="text-gray-300">Active Tasks</span>
                     <span className="text-black">{developers.reduce((acc, d) => acc + d.workloadCount, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                     <span className="text-gray-300">Critical Alerts</span>
                     <span className="text-black">{developers.filter(d => d.riskLevel === 'CRITICAL' || d.riskLevel === 'HIGH').length}</span>
                  </div>
                </div>
            </div>
         </div>

         {/* Chat Area */}
         <div className="flex-1 border border-gray-100 flex flex-col overflow-hidden bg-white">
            <div className="p-6 border-b border-gray-50 bg-gray-50 flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <div className="bg-black p-1.5">
                     <Bot size={16} className="text-white" />
                  </div>
                  <div>
                     <h3 className="text-[10px] font-bold text-black uppercase tracking-widest">Advisor Intelligence</h3>
                     <p className="text-[9px] text-gray-300 font-bold uppercase tracking-widest mt-0.5">Behavior-aware model</p>
                  </div>
               </div>
               {isLoading && <div className="w-2 h-2 bg-black animate-ping"></div>}
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-10 scrollbar-hide">
               {messages.length === 0 ? (
                   <div className="h-full flex flex-col items-center justify-center text-center">
                      <Bot size={32} className="text-gray-100 mb-6" />
                      <h4 className="text-sm font-bold text-black uppercase tracking-tight mb-2">Ready for analysis</h4>
                      <p className="text-[11px] text-gray-400 max-w-xs font-medium leading-relaxed">Ask about team health, burnout risks, or request an automated audit of your current project state.</p>
                   </div>
               ) : (
                  messages.map(msg => (
                     <div key={msg.id} className={`flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-10 h-10 flex items-center justify-center flex-shrink-0 border ${msg.role === 'user' ? 'bg-white border-gray-100' : 'bg-black border-black'}`}>
                           {msg.role === 'user' ? <User size={14} className="text-black" /> : <Bot size={14} className="text-white"/>}
                        </div>
                        <div className={`p-6 text-sm max-w-[85%] leading-relaxed shadow-sm ${
                           msg.role === 'user' 
                             ? 'bg-gray-50 text-gray-600 border border-gray-100' 
                             : 'bg-white text-black border border-gray-200'
                        }`}>
                           <div className="markdown-body prose prose-sm max-w-none">
                              <ReactMarkdown>{msg.text}</ReactMarkdown>
                           </div>
                        </div>
                     </div>
                  ))
               )}
               {isLoading && (
                  <div className="flex gap-6">
                    <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 bg-black border border-black">
                      <Bot size={14} className="text-white"/>
                    </div>
                    <div className="p-6 bg-white border border-gray-200 shadow-sm flex items-center gap-3">
                      <Loader2 size={14} className="animate-spin text-black" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Analyzing behavior patterns...</span>
                    </div>
                  </div>
               )}
            </div>

            <div className="p-8 border-t border-gray-50">
               <div className="relative">
                  <input 
                     type="text" 
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                     placeholder="Ask your advisor about team health..."
                     className="w-full pl-0 pr-12 py-4 bg-transparent border-b border-gray-100 focus:outline-none focus:border-black transition-all text-sm font-bold placeholder:text-gray-200"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={isLoading}
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-gray-300 hover:text-black disabled:opacity-50 transition-colors"
                  >
                     <Send size={18} />
                  </button>
               </div>
               <p className="text-[9px] text-gray-300 mt-4 text-center font-bold uppercase tracking-widest">
                  AI Advisor analyzes live behavioral data. Recommendations are strategic.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
