import React from 'react';
import { Shield, ArrowRight, Zap, BarChart3, Users, Lock, ChevronRight, Check, Mail, MapPin, Phone } from 'lucide-react';

interface LandingProps {
  onGetStarted: () => void;
}

const Landing: React.FC<LandingProps> = ({ onGetStarted }) => {
  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-black selection:text-white">
      
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-10 py-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="bg-black p-2">
            <Shield className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase text-black">FlowGuard</span>
        </div>
        
        <div className="hidden md:flex gap-12 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
          <a href="#services" className="hover:text-black transition-colors">Services</a>
          <a href="#about" className="hover:text-black transition-colors">About</a>
          <a href="#contact" className="hover:text-black transition-colors">Contact</a>
        </div>

        <button 
          onClick={onGetStarted}
          className="px-6 py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-all"
        >
          Get Started
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-48 pb-32 px-10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-300 mb-8 block animate-fade-in">Behavior-Aware Intelligence</span>
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter uppercase leading-[0.85] mb-12 max-w-5xl">
            Secure Your <br />
            <span className="text-gray-200">Software Flow.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-medium max-w-2xl leading-relaxed mb-16">
            The industry standard for risk management. Protect your team from burnout and your projects from delays with AI-driven behavioral insights.
          </p>
          <div className="flex flex-col md:flex-row gap-6">
            <button 
              onClick={onGetStarted}
              className="px-12 py-5 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all flex items-center gap-4 group"
            >
              Start Free Trial
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-12 py-5 border border-gray-100 text-black text-[11px] font-bold uppercase tracking-[0.2em] hover:border-black transition-all">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* GRID SECTION - SERVICES */}
      <section id="services" className="py-32 bg-gray-50 px-10 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-24">
            <div className="max-w-xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300 mb-4 block">Our Services</span>
              <h2 className="text-5xl font-bold tracking-tight uppercase leading-none">Intelligence <br />at every layer.</h2>
            </div>
            <p className="text-gray-400 font-medium max-w-xs leading-relaxed">
              We provide the tools necessary to monitor, predict, and mitigate behavioral risks in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
            <ServiceCard 
              icon={<Zap size={24} />}
              title="Predictive Risk"
              description="Our ML models predict burnout and delays 24 hours before they manifest in your workflow."
            />
            <ServiceCard 
              icon={<BarChart3 size={24} />}
              title="Behavioral Logs"
              description="Deep telemetry tracking of developer activity, workload density, and historical delay patterns."
            />
            <ServiceCard 
              icon={<Users size={24} />}
              title="Team Health"
              description="Automated reassignment suggestions based on individual capacity and risk thresholds."
            />
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 px-10 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300 mb-4 block">About FlowGuard</span>
              <h2 className="text-6xl font-bold tracking-tighter uppercase leading-none mb-8">Built for <br />Trust.</h2>
              <p className="text-gray-400 text-lg font-medium leading-relaxed">
                FlowGuard was founded on a simple principle: software is built by people, not machines. By focusing on the behavioral health of the team, we ensure the technical health of the project.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-12">
              <div>
                <div className="text-4xl font-bold text-black mb-2 tracking-tight">98%</div>
                <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Prediction Accuracy</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-black mb-2 tracking-tight">40%</div>
                <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Burnout Reduction</div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 aspect-square border border-gray-100 flex items-center justify-center p-20">
             <div className="w-full h-full border border-gray-200 relative">
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-black -translate-x-1 -translate-y-1"></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-black translate-x-1 translate-y-1"></div>
                <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center">
                   <Shield size={48} className="text-black mb-8" />
                   <h3 className="text-xl font-bold uppercase tracking-tight mb-4">Verified Security</h3>
                   <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
                      Enterprise-grade encryption and privacy controls are standard on every plan.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-32 px-10 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300 mb-4 block">Get in Touch</span>
              <h2 className="text-5xl font-bold tracking-tight uppercase leading-none mb-12">Let's secure <br />your future.</h2>
              
              <div className="space-y-8">
                <ContactItem icon={<Mail size={18} />} label="Email" value="hello@flowguard.ai" />
                <ContactItem icon={<Phone size={18} />} label="Phone" value="+1 (555) 000-0000" />
                <ContactItem icon={<MapPin size={18} />} label="Office" value="San Francisco, CA" />
              </div>
            </div>

            <div className="bg-white p-12 border border-gray-100">
               <form className="space-y-8">
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">First Name</label>
                       <input type="text" className="w-full bg-transparent border-b border-gray-100 py-2 focus:outline-none focus:border-black transition-all text-sm font-bold" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Last Name</label>
                       <input type="text" className="w-full bg-transparent border-b border-gray-100 py-2 focus:outline-none focus:border-black transition-all text-sm font-bold" />
                    </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Email Address</label>
                     <input type="email" className="w-full bg-transparent border-b border-gray-100 py-2 focus:outline-none focus:border-black transition-all text-sm font-bold" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Message</label>
                     <textarea rows={4} className="w-full bg-transparent border-b border-gray-100 py-2 focus:outline-none focus:border-black transition-all text-sm font-bold resize-none"></textarea>
                  </div>
                  <button className="w-full py-5 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all">
                    Send Message
                  </button>
               </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-24 px-10 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-4">
            <div className="bg-black p-2">
              <Shield className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase text-black">FlowGuard</span>
          </div>
          
          <div className="flex gap-12 text-[10px] font-bold uppercase tracking-widest text-gray-300">
            <a href="#" className="hover:text-black transition-colors">Privacy</a>
            <a href="#" className="hover:text-black transition-colors">Terms</a>
            <a href="#" className="hover:text-black transition-colors">Security</a>
          </div>

          <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">
            © 2026 FlowGuard AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

const ServiceCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-12 hover:bg-gray-50 transition-all group h-full flex flex-col justify-between">
    <div>
      <div className="mb-12 text-gray-300 group-hover:text-black transition-colors">{icon}</div>
      <h3 className="text-2xl font-bold uppercase tracking-tight mb-6">{title}</h3>
      <p className="text-gray-400 text-sm font-medium leading-relaxed">{description}</p>
    </div>
    <div className="mt-12 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black opacity-0 group-hover:opacity-100 transition-all">
      Learn More <ChevronRight size={12} />
    </div>
  </div>
);

const ContactItem: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div className="flex items-center gap-6 group">
    <div className="p-3 bg-white border border-gray-100 text-gray-300 group-hover:text-black group-hover:border-black transition-all">
      {icon}
    </div>
    <div>
      <div className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mb-1">{label}</div>
      <div className="text-sm font-bold text-black uppercase tracking-tight">{value}</div>
    </div>
  </div>
);

export default Landing;
