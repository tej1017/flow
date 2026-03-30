import React from 'react';
import { Shield, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-24 px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="bg-black p-2">
              <Shield className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase text-black">FlowGuard</span>
          </div>
          <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-xs">
            The industry standard for behavior-aware risk management. Protect your team from burnout and your projects from delays with AI-driven insights.
          </p>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-bold text-black uppercase tracking-[0.2em]">Platform</h4>
          <ul className="space-y-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            <li className="hover:text-black cursor-pointer transition-colors">Dashboard</li>
            <li className="hover:text-black cursor-pointer transition-colors">Team & Risk</li>
            <li className="hover:text-black cursor-pointer transition-colors">Task Board</li>
            <li className="hover:text-black cursor-pointer transition-colors">System Logs</li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-bold text-black uppercase tracking-[0.2em]">Company</h4>
          <ul className="space-y-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            <li className="hover:text-black cursor-pointer transition-colors">About Us</li>
            <li className="hover:text-black cursor-pointer transition-colors">Services</li>
            <li className="hover:text-black cursor-pointer transition-colors">Contact</li>
            <li className="hover:text-black cursor-pointer transition-colors">Privacy Policy</li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-bold text-black uppercase tracking-[0.2em]">Social</h4>
          <div className="flex gap-6 text-gray-300">
            <Github size={18} className="hover:text-black cursor-pointer transition-colors" />
            <Twitter size={18} className="hover:text-black cursor-pointer transition-colors" />
            <Linkedin size={18} className="hover:text-black cursor-pointer transition-colors" />
          </div>
          <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest pt-4">© 2026 FlowGuard AI</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
