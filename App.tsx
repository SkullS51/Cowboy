import React, { useState } from 'react';
import { LayoutDashboard, Keyboard, Search, Bot, Menu, X, Shield } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { AppView } from './types';
import DashboardStats from './components/DashboardStats';
import KeyboardDemo from './components/KeyboardDemo';
import ThreatScanner from './components/ThreatScanner';
import AIAdvisor from './components/AIAdvisor';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ view, icon: Icon, label }: { view: AppView; icon: any; label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all w-full text-left ${
        currentView === view
          ? 'bg-brand-green/10 text-brand-green border border-brand-green/20 font-bold shadow-sm'
          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col md:flex-row text-white overflow-hidden">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-gray-800 border-b border-gray-700 p-4 flex justify-between items-center z-50">
        <div className="flex items-center gap-2 font-bold text-lg">
           <Shield className="text-brand-green w-6 h-6" />
           <span className="tracking-tighter">INTERNET<span className="text-brand-green">COWBOY</span></span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed md:relative top-0 left-0 w-64 h-full bg-gray-900 border-r border-gray-800 p-6 flex flex-col z-40 transition-transform transform ${isMobileMenuOpen ? 'translate-x-0 pt-20' : '-translate-x-full md:translate-x-0'}`}>
        <div className="hidden md:flex items-center gap-2 font-bold text-2xl mb-10 text-white">
           <Shield className="text-brand-green w-8 h-8" />
           <span className="tracking-tighter">INTERNET<span className="text-brand-green">COWBOY</span></span>
        </div>

        <nav className="space-y-2 flex-1">
          <NavItem view={AppView.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
          <NavItem view={AppView.KEYBOARD_DEMO} icon={Keyboard} label="Secure Keyboard" />
          <NavItem view={AppView.THREAT_SCANNER} icon={Search} label="Threat Scanner" />
          <NavItem view={AppView.AI_ADVISOR} icon={Bot} label="AI Advisor" />
        </nav>

        <div className="pt-6 border-t border-gray-800">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 rounded-xl border border-gray-700">
                <p className="text-xs text-gray-400 font-semibold mb-2">PRO STATUS</p>
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></div>
                    <span className="text-sm font-bold text-white">Protection Active</span>
                </div>
                <button className="w-full bg-brand-green hover:bg-emerald-600 text-gray-900 text-xs font-bold py-2 rounded transition-colors">
                    Manage Subscription
                </button>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)] md:h-screen bg-gray-900 relative">
         {/* Top Bar (Desktop) */}
         <header className="hidden md:flex items-center justify-between px-8 py-6 bg-gray-900/90 backdrop-blur sticky top-0 z-30 border-b border-gray-800">
            <div>
                <h1 className="text-2xl font-bold text-white">
                    {currentView === AppView.DASHBOARD && 'Security Dashboard'}
                    {currentView === AppView.KEYBOARD_DEMO && 'Adaptive Bodyguard'}
                    {currentView === AppView.THREAT_SCANNER && 'Manual Threat Scanner'}
                    {currentView === AppView.AI_ADVISOR && 'Cybersecurity Advisor'}
                </h1>
                <p className="text-gray-400 text-sm">Real-time protection & analytics</p>
            </div>
            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">v2.4.0-stable</span>
                <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center border border-gray-600">
                    <span className="font-bold text-brand-green">IC</span>
                </div>
            </div>
         </header>

         <div className="p-4 md:p-8">
            {currentView === AppView.DASHBOARD && <DashboardStats />}
            {currentView === AppView.KEYBOARD_DEMO && <KeyboardDemo />}
            {currentView === AppView.THREAT_SCANNER && <ThreatScanner />}
            {currentView === AppView.AI_ADVISOR && <AIAdvisor />}
         </div>
      </main>
      <Analytics />
    </div>
  );
};

export default App;