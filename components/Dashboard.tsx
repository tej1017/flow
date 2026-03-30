import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid, Legend } from 'recharts';
import { AlertTriangle, Zap, Play, Pause, RefreshCw, UserCheck, Activity, TrendingUp, TrendingDown, Shuffle, ArrowRight } from 'lucide-react';
import { Developer, RiskLog } from '../types';

interface DashboardProps {
  developers: Developer[];
  logs: RiskLog[];
  isSimulating: boolean;
  teamStability: number;
  lastEvaluated: string;
  onToggleSimulation: () => void;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  developers, 
  logs, 
  isSimulating, 
  teamStability, 
  lastEvaluated,
  onToggleSimulation, 
  onReset 
}) => {
  
  // Monochrome Risk Colors
  const getRiskColor = (score: number) => {
    if (score > 80) return '#000000'; // Critical = Black
    if (score > 60) return '#404040'; // High = Dark Gray
    return '#d4d4d4'; // Low = Light Gray
  };

  return (
    <div className="p-10 space-y-12 max-w-7xl mx-auto bg-white">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">System Oversight</span>
          <h1 className="text-5xl font-bold text-black tracking-tight uppercase leading-none">Dashboard</h1>
          <p className="text-gray-500 mt-4 font-medium text-sm max-w-md">Monitor real-time behavior risks and automated reassignment flows across your distributed team.</p>
        </div>
        <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end mr-6">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Last Sync</span>
              <span className="text-xs font-bold text-black font-mono">
                {lastEvaluated}
              </span>
            </div>
            <button onClick={onReset} className="p-3 border border-gray-200 text-gray-400 hover:text-black hover:border-black transition-all">
                <RefreshCw size={18} />
            </button>
            <button 
                onClick={onToggleSimulation}
                className={`px-8 py-3 text-sm font-bold uppercase tracking-widest transition-all ${isSimulating ? 'bg-black text-white hover:bg-gray-800' : 'bg-white text-black border border-black hover:bg-gray-50'}`}
            >
                {isSimulating ? 'Stop Monitoring' : 'Start Monitoring'}
            </button>
        </div>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-gray-100 border border-gray-100">
        <MetricCard label="Stability" value={`${teamStability}%`} sub="Overall health" />
        <MetricCard label="Active" value={developers.length.toString()} sub="Contributors" />
        <MetricCard label="Alerts" value={developers.filter(d => d.riskLevel === 'CRITICAL' || d.riskLevel === 'HIGH').length.toString()} sub="High risk" />
        <MetricCard label="Events" value={(logs.length * 14 + 120).toString()} sub="24h Processed" />
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* LEFT COL: RISK MAP */}
        <div className="lg:col-span-2 space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-black text-xl uppercase tracking-tight">Developer Risk Map</h3>
                    <p className="text-gray-400 text-xs mt-1 font-medium">Real-time behavior-aware metrics per contributor.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-black animate-pulse' : 'bg-gray-200'}`}></div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{isSimulating ? 'Live' : 'Paused'}</span>
                </div>
            </div>
            
            <div className="h-80 w-full bg-gray-50 p-6 border border-gray-100">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={developers} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="0" horizontal={false} vertical={true} stroke="#f0f0f0" />
                        <XAxis type="number" domain={[0, 100]} hide />
                        <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 10, fill: '#a3a3a3', fontWeight: 'bold'}} axisLine={false} tickLine={false} />
                        <Tooltip 
                            cursor={{fill: '#f9fafb'}}
                            contentStyle={{ borderRadius: '0px', border: '1px solid #000', boxShadow: 'none', fontSize: '10px', fontWeight: 'bold' }} 
                        />
                        <Bar dataKey="riskScore" name="Current Risk" radius={[0, 0, 0, 0]} barSize={16}>
                            {developers.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={getRiskColor(entry.riskScore)} />
                            ))}
                        </Bar>
                        <Bar dataKey="predictedRiskScore" name="24h Forecast" radius={[0, 0, 0, 0]} barSize={8} fill="#f3f4f6" />
                        <Legend wrapperStyle={{ fontSize: '9px', fontWeight: 'bold', textTransform: 'uppercase', paddingTop: '20px', letterSpacing: '0.1em' }} iconType="square" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Detailed Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {developers.map(dev => (
                    <div key={dev.id} className="p-6 border border-gray-100 bg-white flex items-center justify-between group hover:border-black transition-all">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-50 border border-gray-100 text-black flex items-center justify-center font-bold text-xs group-hover:bg-black group-hover:text-white transition-all">
                                {dev.name.substring(0,2).toUpperCase()}
                            </div>
                            <div>
                                <div className="text-sm font-bold text-black uppercase tracking-tight">{dev.name}</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{dev.role}</div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center justify-end gap-2">
                                <div className="text-lg font-bold text-black">
                                    {dev.riskScore}%
                                </div>
                                {dev.predictedRiskScore > dev.riskScore ? (
                                    <TrendingUp size={14} className="text-black" />
                                ) : (
                                    <TrendingDown size={14} className="text-gray-300" />
                                )}
                            </div>
                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                                Forecast: {dev.predictedRiskScore}%
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* RIGHT COL: LOGS */}
        <div className="space-y-8">
            <div>
                <h3 className="font-bold text-black text-xl uppercase tracking-tight">System Logs</h3>
                <p className="text-gray-400 text-xs mt-1 font-medium">Automated reassignment history.</p>
            </div>
            
            <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2 scrollbar-hide">
                {logs.length === 0 ? (
                    <div className="py-20 text-center border border-dashed border-gray-200">
                        <p className="text-xs font-bold text-gray-300 uppercase tracking-widest">No events detected</p>
                    </div>
                ) : (
                    logs.map(log => (
                        <div key={log.id} className="p-6 bg-white border border-gray-100 text-sm hover:border-black transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-black bg-gray-50 px-2 py-1 border border-gray-100">
                                    {log.type}
                                </span>
                                <span className="text-[10px] text-gray-400 font-mono">{new Date(log.timestamp).toLocaleTimeString()}</span>
                            </div>
                            
                            <p className="text-black font-bold mb-4 leading-tight">{log.message}</p>
                            
                            {log.reassignmentFrom && (
                                <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase mb-4 border-y border-gray-50 py-2">
                                    <Shuffle size={10} />
                                    <span>{log.reassignmentFrom}</span>
                                    <ArrowRight size={8} />
                                    <span>{log.reassignmentTo}</span>
                                </div>
                            )}
                            
                            <div className="text-[11px] text-gray-500 leading-relaxed italic">
                                "{log.aiReasoning}"
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

// Helper Components
const MetricCard: React.FC<{label: string; value: string; sub: string}> = ({ label, value, sub }) => (
    <div className="bg-white p-8 hover:bg-gray-50 transition-all">
        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">{label}</div>
        <div className="text-4xl font-bold text-black mb-1">{value}</div>
        <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{sub}</div>
    </div>
);

export default Dashboard;
