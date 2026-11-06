import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const ProductCatalogue = () => {
  const [showOptions, setShowOptions] = useState(false);

  // URLs for the respective buttons
  // Note: Replace the Finance and FMCG URLs with your actual links if different
  const financeUrl = "";
  const fmcgUrl = "";
  const othersUrl = "https://agentforge.services/agentforgex/";

  return (
    <section id="product-catalogue" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-6">Product Catalogue</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Discover our specialized Agentic Workflows built for enterprise operations.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          {/* <div className="glass p-10 rounded-[2rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-[60px] -z-10 group-hover:bg-emerald-500/20 transition-all duration-500" />
            <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6">
              <Sparkles className="w-7 h-7 text-emerald-400" />
            </div>
            <h3 className="text-3xl font-bold mb-4">DAgent</h3>
            <p className="text-white/60 mb-8 leading-relaxed">
              A data analysis tool that connects to databases, imports files, and gathers data from multiple sources to generate insights and enable interactive querying.          </p>
            <button className="flex items-center gap-2 text-emerald-400 font-bold hover:text-emerald-300 transition-colors group/btn cursor-pointer" onClick={() => window.open("http://157.173.221.226:3000/", "_blank")}>
              Proceed to DAgent <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div> */}

          <div className="glass p-10 md:p-12 rounded-[2.5rem] border border-white/10 hover:border-emerald-500/30 transition-all relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-cyan-500/15 via-emerald-500/10 to-transparent blur-[80px] -z-10 group-hover:scale-110 transition-transform duration-700" />

            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <Zap className="w-7 h-7 text-emerald-400" />
              </div>
              <span className="text-xs uppercase tracking-wider text-emerald-400/90 font-bold px-3.5 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                Agentic Workflow
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">AgentForgeX</h3>
            <p className="text-white/70 mb-8 leading-relaxed text-base md:text-lg max-w-2xl font-normal">
              Process analysis tool that transforms raw business data into structured workflows, identifies inefficiencies, and recommends automation to improve speed, accuracy, and operational efficiency.
            </p>

            <div
              className="inline-flex items-center min-h-[44px] -m-2 p-2"
              onMouseEnter={() => setShowOptions(true)}
              onMouseLeave={() => setShowOptions(false)}
            >
              <AnimatePresence mode="wait">
                {!showOptions ? (
                  <motion.div
                    key="proceed-btn"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="flex items-center gap-2 text-emerald-400 font-bold hover:text-emerald-300 transition-colors group/btn cursor-pointer py-1"
                  >
                    Proceed to AgentForgeX
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="options-buttons"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="flex flex-wrap items-center gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => financeUrl && window.open(financeUrl, "_blank")}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/30 transition-all font-semibold flex items-center gap-2 text-sm cursor-pointer shadow-sm hover:shadow-emerald-500/20 active:scale-95"
                    >
                      Finance <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => fmcgUrl && window.open(fmcgUrl, "_blank")}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/30 transition-all font-semibold flex items-center gap-2 text-sm cursor-pointer shadow-sm hover:shadow-emerald-500/20 active:scale-95"
                    >
                      FMCG <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => window.open(othersUrl, "_blank")}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/30 transition-all font-semibold flex items-center gap-2 text-sm cursor-pointer shadow-sm hover:shadow-emerald-500/20 active:scale-95"
                    >
                      Others <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCatalogue;