import React, { useState } from 'react';
import { Search, Link, Phone, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { analyzeThreatWithGemini } from '../services/geminiService';

const ThreatScanner: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'PHONE' | 'URL'>('PHONE');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleScan = async () => {
    if (!input) return;
    setLoading(true);
    setResult(null);

    // In a real app, this would hit Numverify or Google Safe Browsing APIs.
    // For this Web Demo, we use Gemini to perform a heuristic analysis.
    const analysis = await analyzeThreatWithGemini(input, activeTab);
    
    setLoading(false);
    setResult(analysis);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 animate-fade-in">
        <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-xl overflow-hidden">
            <div className="flex border-b border-gray-700">
                <button 
                    onClick={() => { setActiveTab('PHONE'); setResult(null); setInput(''); }}
                    className={`flex-1 py-4 text-center font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'PHONE' ? 'bg-gray-700 text-brand-green' : 'text-gray-400 hover:text-white'}`}
                >
                    <Phone className="w-5 h-5" /> Phone Checker
                </button>
                <button 
                    onClick={() => { setActiveTab('URL'); setResult(null); setInput(''); }}
                    className={`flex-1 py-4 text-center font-bold flex items-center justify-center gap-2 transition-colors ${activeTab === 'URL' ? 'bg-gray-700 text-brand-blue' : 'text-gray-400 hover:text-white'}`}
                >
                    <Link className="w-5 h-5" /> Link Scanner
                </button>
            </div>

            <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-4">
                    {activeTab === 'PHONE' ? 'Verify Caller Identity' : 'Inspect Suspicious Link'}
                </h2>
                <p className="text-gray-400 mb-6">
                    {activeTab === 'PHONE' 
                        ? 'Enter a phone number to check if it is a known VOIP, spammer, or safe line (Simulated via Numverify logic).' 
                        : 'Paste a URL to check against known phishing databases and heuristic analysis (Simulated via Safe Browsing logic).'}
                </p>

                <div className="flex gap-2 mb-6">
                    <input 
                        type={activeTab === 'PHONE' ? "tel" : "url"}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={activeTab === 'PHONE' ? "+1 (555) 000-0000" : "http://example.com/login"}
                        className="flex-1 bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-green"
                    />
                    <button 
                        onClick={handleScan}
                        disabled={loading || !input}
                        className="bg-brand-green hover:bg-emerald-600 text-gray-900 font-bold px-6 py-3 rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <Search />}
                        Scan
                    </button>
                </div>

                {result && (
                    <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 animate-slide-up">
                        <div className="flex items-start gap-3">
                            {result.toLowerCase().includes("safe") ? (
                                <CheckCircle className="text-brand-green w-6 h-6 shrink-0 mt-1" />
                            ) : (
                                <XCircle className="text-brand-red w-6 h-6 shrink-0 mt-1" />
                            )}
                            <div>
                                <h3 className="font-bold text-white mb-2">Analysis Result</h3>
                                <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                                    {result}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default ThreatScanner;
