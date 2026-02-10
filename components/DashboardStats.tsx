import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid
} from 'recharts';
import { Activity, ShieldCheck, AlertOctagon } from 'lucide-react';

const data = [
  { name: 'Mon', blocked: 4, checks: 12 },
  { name: 'Tue', blocked: 7, checks: 18 },
  { name: 'Wed', blocked: 2, checks: 25 },
  { name: 'Thu', blocked: 12, checks: 20 },
  { name: 'Fri', blocked: 8, checks: 32 },
  { name: 'Sat', blocked: 15, checks: 45 },
  { name: 'Sun', blocked: 5, checks: 14 },
];

const DashboardStats: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 animate-fade-in space-y-6">
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-400 text-sm font-semibold">Threats Blocked</p>
                    <h3 className="text-3xl font-bold text-white mt-1">1,248</h3>
                </div>
                <div className="p-3 bg-brand-red/10 rounded-lg">
                    <AlertOctagon className="text-brand-red w-6 h-6" />
                </div>
            </div>
            <div className="mt-4 h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-brand-red w-[75%]"></div>
            </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-400 text-sm font-semibold">Identity Checks</p>
                    <h3 className="text-3xl font-bold text-white mt-1">432</h3>
                </div>
                <div className="p-3 bg-brand-blue/10 rounded-lg">
                    <Activity className="text-brand-blue w-6 h-6" />
                </div>
            </div>
             <div className="mt-4 h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-brand-blue w-[45%]"></div>
            </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-400 text-sm font-semibold">Device Health</p>
                    <h3 className="text-3xl font-bold text-brand-green mt-1">98%</h3>
                </div>
                <div className="p-3 bg-brand-green/10 rounded-lg">
                    <ShieldCheck className="text-brand-green w-6 h-6" />
                </div>
            </div>
            <div className="mt-4 h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-brand-green w-[98%]"></div>
            </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[400px]">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg flex flex-col min-h-[350px]">
            <h3 className="text-white font-bold mb-4">Weekly Threat Activity</h3>
            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%" minHeight={250}>
                    <BarChart data={data}>
                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #374151', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Bar dataKey="blocked" fill="#ef4444" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg flex flex-col min-h-[350px]">
            <h3 className="text-white font-bold mb-4">Manual Lookups</h3>
            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%" minHeight={250}>
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #374151', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Line type="monotone" dataKey="checks" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;