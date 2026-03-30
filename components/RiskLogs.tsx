import React from 'react';
import { RiskLog } from '../types';
import { Download, Filter, History, Activity, ArrowRight, BrainCircuit, Shuffle } from 'lucide-react';

interface RiskLogsProps {
  logs: RiskLog[];
  onStartTrial: () => void;
}

const RiskLogs: React.FC<RiskLogsProps> = ({ logs, onStartTrial }) => {
  const reassignmentCount = logs.filter(l => l.type === 'REASSIGNMENT').length;

  const handleExportCSV = () => {
    const headers = "Timestamp,Type,Developer,Message,AI_Reasoning,From,To,TaskCount";
    const rows = logs.map(l => 
      `${l.timestamp},${l.type},${l.developerName},"${l.message}","${l.aiReasoning.replace(/"/g, '""')}",${l.reassignmentFrom || ''},${l.reassignmentTo || ''},${l.taskCount || ''}`
    ).join('\n');
    
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowguard_risk_logs_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="p-10 space-y-12 max-w-7xl mx-auto bg-white">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">System Logs</span>
          <h1 className="text-5xl font-bold text-black tracking-tight uppercase leading-none">History</h1>
          <p className="text-gray-500 mt-4 font-medium text-sm max-w-md">Historical record of all automated risk interventions and system-driven reassignments.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={handleExportCSV} className="p-3 border border-gray-200 text-gray-400 hover:text-black hover:border-black transition-all">
            <Download size={18} />
          </button>
          <button className="px-6 py-3 border border-black text-black text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-all">
            Filter Logs
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
        <div className="bg-white p-8 hover:bg-gray-50 transition-all">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Total Actions</div>
            <div className="text-4xl font-bold text-black mb-1">{logs.length}</div>
            <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">System interventions</div>
        </div>
        <div className="bg-white p-8 hover:bg-gray-50 transition-all">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Success Rate</div>
            <div className="text-4xl font-bold text-black mb-1">100%</div>
            <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Intervention health</div>
        </div>
        <div className="bg-white p-8 hover:bg-gray-50 transition-all">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Reassigned</div>
            <div className="text-4xl font-bold text-black mb-1">{reassignmentCount}</div>
            <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Tasks moved</div>
        </div>
      </div>

      {/* Log Table */}
      <div className="bg-white border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 text-[10px] text-gray-400 uppercase font-bold tracking-widest border-b border-gray-100">
                   <tr>
                      <th className="p-6">Timestamp</th>
                      <th className="p-6">Type</th>
                      <th className="p-6">Intervention Details</th>
                      <th className="p-6">AI Reasoning</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   {logs.length === 0 ? (
                       <tr>
                         <td colSpan={4} className="p-20 text-center">
                            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest italic">No intervention history found.</p>
                         </td>
                       </tr>
                   ) : (
                       logs.map(log => (
                           <tr key={log.id} className="hover:bg-gray-50 transition-colors group">
                               <td className="p-6 whitespace-nowrap font-mono text-[10px] text-gray-400">
                                   {new Date(log.timestamp).toLocaleString()}
                               </td>
                               <td className="p-6">
                                   <span className={`px-2 py-1 text-[9px] font-bold uppercase tracking-widest ${
                                       log.type === 'REASSIGNMENT' ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'
                                   }`}>
                                       {log.type}
                                   </span>
                               </td>
                               <td className="p-6">
                                   <div className="space-y-2">
                                     <p className="text-sm font-bold text-black uppercase tracking-tight leading-tight">{log.message}</p>
                                     {log.reassignmentFrom && (
                                       <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase">
                                          <Shuffle size={10} />
                                          <span>{log.reassignmentFrom}</span>
                                          <ArrowRight size={8} />
                                          <span>{log.reassignmentTo}</span>
                                          <span className="ml-2 text-black">x{log.taskCount}</span>
                                       </div>
                                     )}
                                   </div>
                               </td>
                               <td className="p-6">
                                   <div className="flex items-start gap-3">
                                      <BrainCircuit size={14} className="text-gray-300 shrink-0 mt-0.5" />
                                      <p className="text-[11px] text-gray-500 leading-relaxed italic">
                                          "{log.aiReasoning}"
                                      </p>
                                   </div>
                               </td>
                           </tr>
                       ))
                   )}
                </tbody>
             </table>
          </div>
      </div>
    </div>
  );
};

export default RiskLogs;
