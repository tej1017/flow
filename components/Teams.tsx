import React, { useState } from 'react';
import { Developer, Team } from '../types';
import { Download, Plus, MoreVertical, Search, X, Users, Activity, AlertTriangle, TrendingUp, BrainCircuit } from 'lucide-react';

interface TeamsProps {
  developers: Developer[];
  teams: Team[];
  onAddDeveloper: (name: string, role: string, activityScore: number) => void;
  onAddTeam: (name: string) => void;
  onStartTrial: () => void;
  onManualReassignment: (devId: string) => void;
}

const Teams: React.FC<TeamsProps> = ({ developers, teams, onAddDeveloper, onAddTeam, onStartTrial, onManualReassignment }) => {
  const [isDevModalOpen, setIsDevModalOpen] = useState(false);
  const [newDevName, setNewDevName] = useState('');
  const [newDevRole, setNewDevRole] = useState('');
  const [newDevActivity, setNewDevActivity] = useState(80);

  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');

  const handleExportCSV = () => {
    const headers = "ID,Name,Role,Workload,DelayHours,ActivityScore,RiskScore,RiskLevel";
    const rows = developers.map(d => 
      `${d.id},${d.name},${d.role},${d.workloadCount},${d.avgDelayHours},${d.activityScore},${d.riskScore},${d.riskLevel}`
    ).join('\n');
    
    const blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowguard_teams_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const submitTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTeamName) {
      onAddTeam(newTeamName);
      setIsTeamModalOpen(false);
      setNewTeamName('');
    }
  };

  const submitDev = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDevName && newDevRole) {
      onAddDeveloper(newDevName, newDevRole, newDevActivity);
      setIsDevModalOpen(false);
      setNewDevName('');
      setNewDevRole('');
      setNewDevActivity(80);
    }
  };

  return (
    <div className="p-10 space-y-12 max-w-7xl mx-auto bg-white">
      
      {/* MODALS */}
      {isTeamModalOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-white border border-gray-100 p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-black uppercase tracking-tight">New Team</h3>
              <button onClick={() => setIsTeamModalOpen(false)} className="text-gray-400 hover:text-black transition-colors"><X size={20}/></button>
            </div>
            <form onSubmit={submitTeam} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Team Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-sm font-bold"
                  value={newTeamName}
                  onChange={e => setNewTeamName(e.target.value)}
                  placeholder="e.g. Gamma Squad"
                />
              </div>
              <button type="submit" className="w-full bg-black text-white font-bold py-5 uppercase tracking-widest text-xs hover:bg-gray-800 transition-all">
                Create Team
              </button>
            </form>
          </div>
        </div>
      )}

      {isDevModalOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-white border border-gray-100 p-10 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-black uppercase tracking-tight">Add Developer</h3>
              <button onClick={() => setIsDevModalOpen(false)} className="text-gray-400 hover:text-black transition-colors"><X size={20}/></button>
            </div>
            <form onSubmit={submitDev} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-sm font-bold"
                  value={newDevName}
                  onChange={e => setNewDevName(e.target.value)}
                  placeholder="e.g. Jordan Lee"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Role</label>
                <select 
                  required
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-black transition-all text-sm font-bold bg-transparent"
                  value={newDevRole}
                  onChange={e => setNewDevRole(e.target.value)}
                >
                  <option value="">Select Role</option>
                  <option value="Frontend Dev">Frontend Dev</option>
                  <option value="Backend Dev">Backend Dev</option>
                  <option value="Full Stack">Full Stack</option>
                  <option value="DevOps">DevOps</option>
                  <option value="QA Engineer">QA Engineer</option>
                </select>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Initial Activity</label>
                  <span className="text-[10px] font-bold text-black">{newDevActivity}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  className="w-full h-1 bg-gray-100 appearance-none cursor-pointer accent-black"
                  value={newDevActivity}
                  onChange={e => setNewDevActivity(parseInt(e.target.value))}
                />
              </div>
              <button type="submit" className="w-full bg-black text-white font-bold py-5 uppercase tracking-widest text-xs hover:bg-gray-800 transition-all">
                Add Member
              </button>
            </form>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">Team Management</span>
          <h1 className="text-5xl font-bold text-black tracking-tight uppercase leading-none">Directory</h1>
          <p className="text-gray-500 mt-4 font-medium text-sm max-w-md">Manage your developers and monitor their risk profiles across all active teams.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={handleExportCSV} className="p-3 border border-gray-200 text-gray-400 hover:text-black hover:border-black transition-all">
            <Download size={18} />
          </button>
          <button onClick={() => setIsTeamModalOpen(true)} className="px-6 py-3 border border-black text-black text-[10px] font-bold uppercase tracking-widest hover:bg-gray-50 transition-all">
            New Team
          </button>
          <button onClick={() => setIsDevModalOpen(true)} className="px-6 py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all">
            Add Developer
          </button>
        </div>
      </div>

      {/* Teams Grid */}
      <div className="space-y-6">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Active Teams</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {teams.map(team => (
            <div key={team.id} className="p-6 border border-gray-100 bg-white hover:border-black transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-sm font-bold text-black uppercase tracking-tight">{team.name}</span>
                <button className="text-gray-200 group-hover:text-black transition-colors"><MoreVertical size={14} /></button>
              </div>
              <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{team.memberCount} members</p>
            </div>
          ))}
        </div>
      </div>

      {/* Members Grid */}
      <div className="space-y-8">
        <div className="flex justify-between items-center">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Contributors</h3>
            <div className="relative w-64">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
                <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-8 pr-4 py-2 bg-transparent border-b border-gray-100 focus:outline-none focus:border-black transition-all text-xs font-bold placeholder:text-gray-200"
                />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {developers.map(dev => (
            <div key={dev.id} className="p-8 border border-gray-100 bg-white hover:border-black transition-all group flex flex-col">
               
               <div className="flex items-center gap-6 mb-8">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle cx="32" cy="32" r="30" stroke="#f9fafb" strokeWidth="2" fill="transparent" />
                      <circle
                        cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" fill="transparent"
                        strokeDasharray={2 * Math.PI * 30}
                        strokeDashoffset={2 * Math.PI * 30 * (1 - dev.riskScore / 100)}
                        className={`${
                          dev.riskLevel === 'CRITICAL' ? 'text-black' :
                          dev.riskLevel === 'HIGH' ? 'text-gray-600' :
                          dev.riskLevel === 'MODERATE' ? 'text-gray-400' :
                          'text-gray-200'
                        } transition-all duration-700`}
                      />
                    </svg>
                    <div className="w-12 h-12 bg-gray-50 text-black flex items-center justify-center text-xs font-bold group-hover:bg-black group-hover:text-white transition-all">
                      {dev.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-black uppercase tracking-tight">{dev.name}</h4>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">{dev.role}</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-8 mb-8">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">Risk</p>
                    <p className="text-xl font-bold text-black">{dev.riskScore}%</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">Forecast</p>
                      <TrendingUp size={10} className={dev.predictedRiskScore > dev.riskScore ? 'text-black' : 'text-gray-200'} />
                    </div>
                    <p className="text-xl font-bold text-black">{dev.predictedRiskScore}%</p>
                  </div>
               </div>

               <div className="bg-gray-50 p-4 mb-8 flex-1 border border-gray-50">
                  <div className="flex items-center gap-2 mb-2">
                    <BrainCircuit size={12} className="text-gray-400" />
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">AI Analysis</span>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed italic">
                    "{dev.xaiReasoning || `System detected ${dev.riskLevel.toLowerCase()} risk profile based on current telemetry.`}"
                  </p>
               </div>

               {(dev.riskLevel === 'HIGH' || dev.riskLevel === 'CRITICAL') && (
                 <button 
                  onClick={() => onManualReassignment(dev.id)}
                  className="w-full bg-black text-white font-bold py-4 text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-800 transition-all"
                 >
                   <AlertTriangle size={14} /> Reassign Tasks
                 </button>
               )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teams;
