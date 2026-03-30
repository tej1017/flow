import React from 'react';
import { Developer, Team, Task, RiskLog } from '../types';
import { Download, Database, FileJson, Copy, FileSpreadsheet } from 'lucide-react';

interface DataSetProps {
  developers: Developer[];
  teams: Team[];
  tasks: Task[];
  logs: RiskLog[];
}

const DataSet: React.FC<DataSetProps> = ({ developers, teams, tasks, logs }) => {
  
  const fullDataset = {
    metadata: {
        exportedAt: new Date().toISOString(),
        version: "1.0.0",
        system: "FlowGuard AI"
    },
    developers,
    teams,
    tasks,
    logs
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
  };

  const handleDownloadJSON = () => {
    const jsonString = JSON.stringify(fullDataset, null, 2);
    downloadFile(jsonString, `flowguard_dataset_${new Date().getTime()}.json`, 'application/json');
  };

  const handleCopyJSON = () => {
      navigator.clipboard.writeText(JSON.stringify(fullDataset, null, 2));
      // Using a custom notification instead of alert
      const toast = document.createElement('div');
      toast.className = 'fixed bottom-10 right-10 bg-black text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest z-50';
      toast.innerText = 'JSON Copied to Clipboard';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
  };

  const handleDownloadDevsCSV = () => {
      const headers = "ID,Name,Role,Workload_Count,Avg_Delay_Hours,Activity_Score,Risk_Score,Risk_Level";
      const rows = developers.map(d => 
          `${d.id},${d.name},${d.role},${d.workloadCount},${d.avgDelayHours},${d.activityScore},${d.riskScore},${d.riskLevel}`
      ).join('\n');
      downloadFile(headers + '\n' + rows, `flowguard_developers_${Date.now()}.csv`, 'text/csv');
  };

  const handleDownloadTasksCSV = () => {
      const headers = "ID,Title,Assignee_ID,Assignee_Name,Status,Priority,Due_Date";
      const rows = tasks.map(t => 
          `${t.id},"${t.title}",${t.assigneeId},${t.assigneeName},${t.status},${t.priority},"${t.dueDate}"`
      ).join('\n');
      downloadFile(headers + '\n' + rows, `flowguard_tasks_${Date.now()}.csv`, 'text/csv');
  };

  const handleDownloadLogsCSV = () => {
      const headers = "ID,Timestamp,Type,Developer_Name,Message,AI_Reasoning";
      const rows = logs.map(l => 
          `${l.id},${l.timestamp},${l.type},${l.developerName},"${l.message}","${l.aiReasoning.replace(/"/g, '""')}"`
      ).join('\n');
      downloadFile(headers + '\n' + rows, `flowguard_logs_${Date.now()}.csv`, 'text/csv');
  };

  return (
    <div className="p-10 space-y-12 max-w-7xl mx-auto bg-white">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">Data Registry</span>
          <h1 className="text-5xl font-bold text-black tracking-tight uppercase leading-none">Telemetry</h1>
          <p className="text-gray-500 mt-4 font-medium text-sm max-w-md">Access and export the raw telemetry used by the AI engine.</p>
        </div>
        <div className="flex gap-4">
           <button onClick={handleCopyJSON} className="p-3 border border-gray-200 text-gray-400 hover:text-black hover:border-black transition-all">
            <Copy size={18} />
          </button>
          <button onClick={handleDownloadJSON} className="px-6 py-3 border border-black text-black text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-all flex items-center gap-3">
            <Download size={14} /> Export JSON
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
        <DataCard label="Developers" count={developers.length} size={JSON.stringify(developers).length} onDownload={handleDownloadDevsCSV} />
        <DataCard label="Active Tasks" count={tasks.length} size={JSON.stringify(tasks).length} onDownload={handleDownloadTasksCSV} />
        <DataCard label="Event Logs" count={logs.length} size={JSON.stringify(logs).length} onDownload={handleDownloadLogsCSV} />
      </div>

      <div className="bg-white border border-gray-100">
        <div className="p-6 border-b border-gray-50 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <FileJson size={16} className="text-black"/>
                <span className="text-[10px] font-bold text-black uppercase tracking-widest">current_state.json</span>
            </div>
            <span className="text-[9px] text-gray-300 font-bold uppercase tracking-widest">Read-only View</span>
        </div>
        <div className="p-10 overflow-auto max-h-[600px] scrollbar-hide bg-white">
            <pre className="font-mono text-[11px] text-gray-400 leading-relaxed">
{JSON.stringify(fullDataset, null, 2)}
            </pre>
        </div>
      </div>
    </div>
  );
};

const DataCard: React.FC<{ label: string, count: number, size: number, onDownload: () => void }> = ({ label, count, size, onDownload }) => (
    <div className="bg-white p-8 hover:bg-gray-50 transition-all group flex flex-col justify-between h-56">
        <div>
            <div className="flex justify-between items-start mb-6">
                <div className="p-2 bg-gray-50 group-hover:bg-black group-hover:text-white transition-colors">
                    <Database size={18} />
                </div>
                <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">{size} bytes</span>
            </div>
            <div className="text-4xl font-bold text-black mb-1">{count}</div>
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</div>
        </div>
        <button 
            onClick={onDownload} 
            className="mt-6 flex items-center justify-center gap-3 w-full py-3 border border-gray-100 hover:border-black text-[10px] font-bold text-gray-400 hover:text-black transition-all uppercase tracking-widest"
        >
            <FileSpreadsheet size={14} /> Download CSV
        </button>
    </div>
);

export default DataSet;
