import React from 'react';
import { motion } from 'motion/react';
import {
    Activity, 
    Cpu, 
    Globe, 
    Users,
    Mail,
    Clock,
    Hand
} from 'lucide-react';


const Footer = () => (
  <footer className="py-20 px-6 border-t border-white/10">
    <div className="max-w-7xl mx-auto">
      
      {/* Contact Section */}
      <div id="contact" className="flex flex-col items-center justify-center mb-32 scroll-mt-24">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 mb-8 border border-emerald-500/20">
          <Hand className="w-4 h-4" />
          <span className="text-xs font-semibold tracking-wider uppercase">We're here for you</span>
        </div>
        
        <h2 className="text-5xl md:text-6xl font-medium mb-6 tracking-tight text-white">
          Contact <span className="italic text-emerald-400 font-serif">Us</span>
        </h2>
        
        <p className="text-white/60 text-lg mb-12 text-center max-w-2xl">
          Have questions, feedback, or just want to say hello? We'd love to hear from you.
        </p>
        
        <div className="grid md:grid-cols-2 gap-4 w-full max-w-2xl">
          {/* Email Card */}
          <div 
            onClick={() => window.open("https://mail.google.com", "_blank")}
            className="group cursor-pointer bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-[#222] hover:border-emerald-500/30 transition-all"
          >
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
              <Mail className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold mb-1 text-white group-hover:text-emerald-400 transition-colors">Email Us</h3>
            <p className="text-white/40 text-sm mb-3">For general inquiries and support</p>
            <span className="text-white/80 group-hover:text-emerald-400 transition-colors text-sm">
             info@agentforge.services 
            </span>
          </div>
          
          {/* Response Time Card */}
          <div className="group bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 flex flex-col items-center text-center hover:bg-[#222] hover:border-emerald-500/30 transition-all">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500/20 transition-colors">
              <Clock className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold mb-1 text-white">Response Time</h3>
            <p className="text-white/40 text-sm mb-3">We typically respond within</p>
            <span className="text-white/80 font-medium text-sm group-hover:text-emerald-400 transition-colors">24-48 hours</span>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-12 mb-16 pt-16 border-t border-white/5">
        <div className="col-span-2">
          <a href="#home" className="flex items-center gap-2 mb-6 group/logo hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Cpu className="text-black w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tighter">AgentForge</span>
          </a>
          <p className="text-white/40 max-w-sm leading-relaxed">
            The Enterprise Agentic Workflows Platform. Bridging the gap between raw operational data and autonomous execution.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6">The Fabric</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#platform" className="hover:text-emerald-400">Constraints-Driven Execution</a></li>
            <li><a href="#platform" className="hover:text-emerald-400">Codified Intelligence</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#why-agents" className="hover:text-emerald-400">The Shift</a></li>
            <li><a href="#" className="hover:text-emerald-400">Careers</a></li>
            <li><a href="#contact" className="hover:text-emerald-400">Contact</a></li>
            <li><a href="#" className="hover:text-emerald-400">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5 text-xs text-white/20">
        <p>© 2026 AgentForge. Human-Led. Agent-Operated. Outcome-Driven.</p>
        <div className="flex gap-6">
          <Globe className="w-4 h-4 hover:text-white cursor-pointer" />
          <Users className="w-4 h-4 hover:text-white cursor-pointer" />
          <Activity className="w-4 h-4 hover:text-white cursor-pointer" />
        </div>
      </div>
    </div>
  </footer>
);
export default Footer;