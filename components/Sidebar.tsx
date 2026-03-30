import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CheckSquare, 
  History, 
  Database, 
  Bot, 
  LogOut,
  Shield
} from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  onNavigate: (view: View) => void;
  onLogout: () => void;
  user?: any;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, onLogout, user }) => {
  const menuItems: { id: View; label: string; icon: any }[] = [
    { id: 'DASHBOARD', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'TEAMS', label: 'Team & Risk', icon: Users },
    { id: 'TASKS', label: 'Task Board', icon: CheckSquare },
    { id: 'RISK_LOGS', label: 'System Logs', icon: History },
    { id: 'DATASET', label: 'Data Registry', icon: Database },
    { id: 'AI_ADVISOR', label: 'AI Advisor', icon: Bot },
  ];

  return (
    <div className="w-80 h-screen bg-white border-r border-gray-100 flex flex-col p-10 fixed left-0 top-0 z-40 overflow-y-auto">
      {/* LOGO */}
      <div className="flex items-center gap-4 mb-20">
        <div className="bg-black p-2">
          <Shield className="text-white" size={20} />
        </div>
        <span className="text-xl font-bold tracking-tighter uppercase text-black">FlowGuard</span>
      </div>

      {/* NAV */}
      <nav className="flex-1 space-y-10">
        <div className="space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300 mb-6 block">Command Center</span>
          <div className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-4 px-0 py-3 text-[11px] font-bold uppercase tracking-widest transition-all group ${
                  currentView === item.id 
                    ? 'text-black' 
                    : 'text-gray-300 hover:text-black'
                }`}
              >
                <item.icon size={16} className={currentView === item.id ? 'text-black' : 'text-gray-200 group-hover:text-black transition-colors'} />
                {item.label}
                {currentView === item.id && (
                  <div className="ml-auto w-1.5 h-1.5 bg-black"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-10 border-t border-gray-50">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300 mb-6 block">Account</span>
          <div className="flex items-center gap-4 py-3">
             <div className="w-8 h-8 bg-gray-50 border border-gray-100 flex items-center justify-center text-[10px] font-bold text-black uppercase">
                {user?.name?.charAt(0) || 'U'}
             </div>
             <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-black uppercase truncate">{user?.name || 'User'}</p>
                <p className="text-[9px] font-bold text-gray-300 uppercase truncate">Administrator</p>
             </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-0 py-3 text-[11px] font-bold uppercase tracking-widest text-gray-300 hover:text-black transition-all group"
          >
            <LogOut size={16} className="text-gray-200 group-hover:text-black transition-colors" />
            Sign Out
          </button>
        </div>
      </nav>

      {/* FOOTER */}
      <div className="pt-10 border-t border-gray-50">
         <div className="flex items-center gap-2 text-[9px] font-bold text-gray-300 uppercase tracking-widest">
            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
            System Operational
         </div>
      </div>
    </div>
  );
};

export default Sidebar;
