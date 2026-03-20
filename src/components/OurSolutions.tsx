import React from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  Trophy, 
  GraduationCap, 
  Factory, 
  ShoppingBag, 
  User
} from 'lucide-react';


const OurSolutions = () => (
  <section id="our-solutions" className="py-24 px-6 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-6">Our Solutions</h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Tailored AI agent architectures for specialized industry needs and absolute personal productivity.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h3 className="text-3xl font-bold mb-8 flex items-center gap-4">
            <Briefcase className="w-8 h-8 text-emerald-400" />
            Industry Solutions Agents
          </h3>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 glass rounded-full flex items-center justify-center group">
                <Trophy className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">Sports</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Automate performance analytics, fan engagement, and operations tailored for sports organizations.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 glass rounded-full flex items-center justify-center group">
                <GraduationCap className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">Education</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Personalized learning paths and administrative workflow automation for educational institutions.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 glass rounded-full flex items-center justify-center group">
                <Factory className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">Manufacturing</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Supply chain optimization, predictive maintenance, and floor tracking for seamless production.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 glass rounded-full flex items-center justify-center group">
                <ShoppingBag className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2">Consumer Products</h4>
                <p className="text-white/60 text-sm leading-relaxed">
                  Inventory forecasting and hyper-personalized customer experiences for the retail sector.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-emerald-500/20 blur-[80px] rounded-full" />
          <div className="relative glass p-10 rounded-3xl border-emerald-500/20 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6">
              <User className="w-10 h-10 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Personal Agents</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Empower your individual workflow with personalized agents designed to handle specific daily tasks, intelligent scheduling, and rapid data synthesis. These agents operate autonomously across your digital footprint.
            </p>
            <div className="space-y-4 w-full text-left font-mono text-xs glass bg-black/20 p-5 rounded-xl border border-white/5">
              <div className="flex gap-3">
                <span className="text-emerald-500/50">Task:</span>
                <span className="text-white/80">Schedule sync meeting with dev team</span>
              </div>
              <div className="flex gap-3">
                <span className="text-emerald-500/50">Status:</span>
                <span className="text-emerald-400">Conflict resolved. Invites sent.</span>
              </div>
              <div className="flex gap-3 mt-4">
                <span className="text-emerald-500/50">Task:</span>
                <span className="text-white/80">Draft response to quarterly review</span>
              </div>
              <div className="flex gap-3">
                <span className="text-emerald-500/50">Status:</span>
                <span className="text-emerald-400">Context gathered. Draft ready for review.</span>
              </div>
            </div>
            <button className="mt-8 w-full py-4 bg-emerald-500 text-black rounded-xl font-bold hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]">
              Configure Your Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default OurSolutions;