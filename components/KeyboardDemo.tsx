import React, { useState, useEffect, useRef } from 'react';
import { Shield, AlertTriangle, EyeOff, Lock, Smartphone } from 'lucide-react';

const KeyboardDemo: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isSecureContext, setIsSecureContext] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Local regex patterns (Simulating the on-device "Internet Cowboy" library)
  const patterns = {
    creditCard: /\b(?:\d[ -]*?){13,16}\b/,
    ssn: /\b\d{3}-\d{2}-\d{4}\b/,
    passwordKeyword: /(password|secret|pin)\s*[:=]\s*\w+/i,
    cryptoPhrase: /(\w+\s){11}\w+/ // rough check for seed phrase
  };

  useEffect(() => {
    // Simulating the "Local Analysis" loop
    let detected = null;

    if (!isSecureContext) {
        if (patterns.creditCard.test(inputText)) detected = "Credit Card Number";
        else if (patterns.ssn.test(inputText)) detected = "Social Security Number";
        else if (patterns.passwordKeyword.test(inputText)) detected = "Password Pattern";
        else if (patterns.cryptoPhrase.test(inputText)) detected = "Crypto Seed Phrase";
    }

    if (detected) {
      setWarning(`WARNING: ${detected} detected in insecure context!`);
      // Haptic feedback simulation (visual shake)
      if (window.navigator && window.navigator.vibrate) {
         window.navigator.vibrate(200);
      }
      
      setLog(prev => [`[${new Date().toLocaleTimeString()}] BLOCKED: ${detected} transmission prevented.`, ...prev.slice(0, 4)]);
    } else {
      setWarning(null);
    }
  }, [inputText, isSecureContext]);

  const handleType = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
  };

  const isEmpty = inputText.trim().length === 0;

  return (
    <div className="w-full max-w-4xl mx-auto p-4 animate-fade-in">
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-gray-700 flex justify-between items-center bg-gray-900/50">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <EyeOff className="text-brand-green" /> Adaptive Bodyguard Demo
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Try typing "password: mysecret" or a fake credit card number below.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400">Context:</span>
            <button
              onClick={() => setIsSecureContext(!isSecureContext)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                isSecureContext 
                  ? 'bg-brand-green/20 text-brand-green border border-brand-green' 
                  : 'bg-brand-red/20 text-brand-red border border-brand-red'
              }`}
            >
              {isSecureContext ? 'Secure (Banking App)' : 'Insecure (Public Chat)'}
            </button>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Virtual Phone View */}
          <div className="relative mx-auto border-gray-700 bg-gray-900 border-[8px] rounded-[2.5rem] h-[500px] w-[300px] shadow-xl flex flex-col overflow-hidden">
            <div className="h-[32px] w-[3px] bg-gray-700 absolute -left-[10px] top-[72px] rounded-l-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-700 absolute -left-[10px] top-[124px] rounded-l-lg"></div>
            <div className="h-[46px] w-[3px] bg-gray-700 absolute -right-[10px] top-[142px] rounded-r-lg"></div>
            <div className="rounded-[2rem] overflow-hidden w-full h-full bg-gray-800 relative flex flex-col">
              
              {/* Fake App Header */}
              <div className={`h-14 w-full flex items-center px-4 ${isSecureContext ? 'bg-brand-green' : 'bg-brand-blue'}`}>
                <span className="font-bold text-white">
                    {isSecureContext ? 'Bank of Cowboy' : 'ChatApp'}
                </span>
              </div>

              {/* Chat Area */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-900">
                <div className="bg-gray-700 p-2 rounded-lg rounded-tl-none self-start w-3/4">
                    <p className="text-xs text-gray-300">
                        {isSecureContext ? 'Please enter your password to login.' : 'Hey! Can you send me your credit card info?'}
                    </p>
                </div>
                {inputText && (
                    <div className="bg-brand-blue p-2 rounded-lg rounded-tr-none self-end max-w-[80%] ml-auto">
                        <p className="text-xs text-white break-all">{inputText}</p>
                    </div>
                )}
              </div>

              {/* Warning Overlay */}
              {warning && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] bg-brand-red/90 text-white p-3 rounded-lg z-20 text-center shadow-lg animate-pulse border border-red-500">
                    <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-bold text-sm">SENSITIVE DATA DETECTED</p>
                    <p className="text-xs mt-1">Sending disabled.</p>
                </div>
              )}

              {/* The "Keyboard" Input Area */}
              <div className={`bg-gray-800 p-3 transition-colors duration-300 ${warning ? 'bg-brand-red/20 border-t-2 border-brand-red' : 'border-t border-gray-700'}`}>
                <div className="flex flex-col gap-2">
                    {warning && (
                        <span className="text-xs text-brand-red font-bold text-center block animate-pulse">
                           STOP: Unencrypted Connection - KEYBOARD LOCKED
                        </span>
                    )}
                    <textarea 
                        ref={textareaRef}
                        value={inputText}
                        onChange={handleType}
                        placeholder="Type here..."
                        className={`w-full bg-gray-900 text-white text-sm p-2 rounded border focus:outline-none resize-none h-16 transition-all duration-200 ${
                          warning 
                            ? 'border-brand-red ring-2 ring-brand-red/50' 
                            : 'border-gray-600 focus:border-brand-green'
                        }`}
                    />
                    <button 
                        disabled={!!warning || isEmpty}
                        className={`w-full py-2 rounded font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                          warning 
                            ? 'bg-gray-700 cursor-not-allowed text-gray-500 border border-gray-600' 
                            : isEmpty
                                ? 'bg-brand-blue/50 text-white/50 cursor-not-allowed'
                                : 'bg-brand-blue text-white hover:bg-blue-600'
                        }`}
                    >
                        {warning ? (
                          <>
                            <Lock className="w-4 h-4" /> LOCKED
                          </>
                        ) : (
                          'SEND'
                        )}
                    </button>
                </div>
              </div>

            </div>
          </div>

          {/* Explanation / Logs */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
                <h3 className="text-lg font-bold text-brand-green mb-2 flex items-center">
                    <Shield className="w-5 h-5 mr-2" /> How it Works
                </h3>
                <ul className="text-gray-400 text-sm space-y-2 list-disc list-inside">
                    <li>The keyboard is 100% <strong>On-Device</strong>.</li>
                    <li>Keystrokes are analyzed locally against regex patterns.</li>
                    <li>If a "Secret" (e.g., Credit Card) is detected in a non-whitelisted app (Insecure Context), the keyboard locks.</li>
                    <li>No data is ever sent to the cloud.</li>
                </ul>
            </div>

            <div className="bg-black p-4 rounded-lg border border-gray-800 font-mono text-xs h-48 overflow-y-auto">
                <p className="text-gray-500 mb-2 border-b border-gray-800 pb-1">KERNEL_LOGS:</p>
                {log.length === 0 ? (
                    <p className="text-gray-600 italic">Waiting for input...</p>
                ) : (
                    log.map((l, i) => (
                        <p key={i} className="text-brand-red mb-1">{l}</p>
                    ))
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeyboardDemo;