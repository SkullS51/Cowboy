import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertCircle } from 'lucide-react';
import { chatWithSecurityAdvisor } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIAdvisor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello, I am the Internet Cowboy Advisor. Ask me about recent phishing trends, how to secure your crypto, or verify a suspicious message.', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
    }));

    const responseText = await chatWithSecurityAdvisor(userMsg.text, history);

    const botMsg: ChatMessage = { role: 'model', text: responseText, timestamp: new Date() };
    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 animate-fade-in h-[calc(100vh-12rem)] flex flex-col">
      <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-xl flex flex-col h-full overflow-hidden">
        <div className="bg-gray-900/50 p-4 border-b border-gray-700 flex items-center gap-3">
            <div className="p-2 bg-brand-green/10 rounded-full">
                <Bot className="text-brand-green w-6 h-6" />
            </div>
            <div>
                <h2 className="text-white font-bold">Security Advisor</h2>
                <p className="text-gray-400 text-xs">Powered by Gemini 2.5 Flash</p>
            </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user' 
                        ? 'bg-brand-blue text-white rounded-tr-none' 
                        : 'bg-gray-700 text-gray-200 rounded-tl-none border border-gray-600'
                    }`}>
                        <div className="flex items-center gap-2 mb-1 opacity-50 text-xs">
                            {msg.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                            <span>{msg.role === 'user' ? 'You' : 'Advisor'}</span>
                        </div>
                        <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
                    </div>
                </div>
            ))}
            {loading && (
                <div className="flex justify-start">
                    <div className="bg-gray-700 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms'}}></div>
                    </div>
                </div>
            )}
        </div>

        <div className="p-4 bg-gray-900 border-t border-gray-700">
            <div className="relative">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask about a security threat..."
                    className="w-full bg-gray-800 border border-gray-600 rounded-full pl-6 pr-14 py-3 text-white focus:outline-none focus:border-brand-green"
                />
                <button 
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-green p-2 rounded-full text-gray-900 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <Send className="w-4 h-4" />
                </button>
            </div>
            <div className="mt-2 flex items-center justify-center gap-2 text-[10px] text-gray-500">
                <AlertCircle className="w-3 h-3" />
                <span>AI can make mistakes. Verify critical security info manually.</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
