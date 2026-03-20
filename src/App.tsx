/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Cpu, 
  Database, 
  ArrowRight,  
  Workflow,
 
} from 'lucide-react';
import ProductCatalogue from './components/ProductCatalouge';
import OurSolutions from './components/OurSolutions';
import HowItWorks from './components/HowItWorks';
import WhyAgents from './components/WhyAgents';
import Pricing from './components/Pricing';
import Footer from "../src/layout/Footer"

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 glass px-6 py-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <a href="#home" className="flex items-center gap-2 group/logo hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
          <Cpu className="text-black w-5 h-5" />
        </div>
        <span className="text-xl font-bold tracking-tighter">AgentForge</span>
      </a>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How It Works</a>
        <a href="#why-agents" className="hover:text-emerald-400 transition-colors">Why Agents</a>
        <a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a>
        <a href="#product-catalogue" className="hover:text-emerald-400 transition-colors">Product Catalogue</a>
        <a href="#our-solutions" className="hover:text-emerald-400 transition-colors">Our Solutions</a>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-sm font-medium hover:text-emerald-400 transition-colors">Login</button>
        <button className="bg-emerald-500 text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-emerald-400 transition-all">
          Request Demo
        </button>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 px-6 overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
    </div>
    
    <div className="max-w-7xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
          The Enterprise AI Execution Platform
        </span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
          Welcome to <span className="gradient-text">AgentForge</span>
        </h1>
        <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto mb-10 leading-relaxed">
          Agentification is not just about productivity — it’s about creating new business models. 
          Stop guessing how your business operates and stop wrapping legacy systems in simple chatbots.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-emerald-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 group">
            Request a Demo <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto glass px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
            Start Your Free Trial
          </button>
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-20 relative"
      >
        <div className="glass rounded-2xl p-4 aspect-video max-w-5xl mx-auto overflow-hidden shadow-2xl shadow-emerald-500/5">
          <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="bg-white/5 rounded px-3 py-1 text-[10px] font-mono text-white/40">
              agentforge.ai/dashboard/orchestrator
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4 h-full">
            <div className="col-span-3 space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-20 bg-white/5 rounded-lg animate-pulse" />
              ))}
            </div>
            <div className="col-span-9 bg-white/5 rounded-lg overflow-hidden relative group/dashboard">
              <img 
                src="https://picsum.photos/seed/ai-orchestrator/1200/800" 
                alt="AI Orchestrator Illustration" 
                className="w-full h-full object-cover opacity-30 group-hover/dashboard:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
              
              {/* Floating Nodes */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 glass p-3 rounded-xl flex items-center gap-3 z-20"
              >
                <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Database className="w-4 h-4 text-black" />
                </div>
                <div className="text-[10px] font-bold">ERP Ingestion</div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/3 right-1/4 glass p-3 rounded-xl flex items-center gap-3 z-20"
              >
                <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
                  <Zap className="w-4 h-4 text-black" />
                </div>
                <div className="text-[10px] font-bold">Agent Execution</div>
              </motion.div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
                <Workflow className="w-16 h-16 text-emerald-400 relative z-10" />
              </div>

              <div className="absolute bottom-6 left-6 right-6 space-y-2 z-20">
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "70%" }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                    className="h-full bg-emerald-500"
                  />
                </div>
                <div className="flex justify-between text-[8px] font-mono text-white/40">
                  <span>ORCHESTRATION_LOAD</span>
                  <span>70% OPTIMIZED</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);




export default function App() {
  return (
    <div id="home" className="min-h-screen selection:bg-emerald-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <WhyAgents />
        <Pricing />
        <ProductCatalogue />
        <OurSolutions />
        
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto glass p-12 rounded-[3rem] text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] -z-10" />
            <h2 className="text-4xl font-bold mb-6">Ready to stop mapping processes and start transforming them?</h2>
            <p className="text-white/60 mb-10 text-lg">
              Join the 90-Day Velocity program and unearth the absolute trueness of your organizational processes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-emerald-500 text-black px-10 py-5 rounded-full font-bold text-xl hover:bg-emerald-400 transition-all">
                Request a Demo
              </button>
              <button className="w-full sm:w-auto glass px-10 py-5 rounded-full font-bold text-xl hover:bg-white/10 transition-all">
                Start Your Free Trial
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
