import React from 'react';
import { motion } from 'motion/react';  
import { 
  Workflow, 
  Database, 
  CheckCircle2
} from 'lucide-react';



const PricingCard = ({ title, description, features, workflows, data, highlighted = false }: any) => (
  <div className={`relative p-8 rounded-3xl transition-all ${highlighted ? 'bg-emerald-500 text-black scale-105 z-10' : 'glass'}`}>
    {highlighted && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
        Most Popular
      </div>
    )}
    <h3 className="text-2xl font-bold mb-6">{title}</h3>
    <p className={`text-sm mb-8 ${highlighted ? 'text-black/80' : 'text-white/60'}`}>{description}</p>
    
    <div className="space-y-4 mb-8">
      <div className="flex items-center gap-3">
        <Workflow className={`w-5 h-5 ${highlighted ? 'text-black' : 'text-emerald-400'}`} />
        <span className="text-sm font-bold">{workflows}</span>
      </div>
      <div className="flex items-center gap-3">
        <Database className={`w-5 h-5 ${highlighted ? 'text-black' : 'text-emerald-400'}`} />
        <span className="text-sm font-bold">{data}</span>
      </div>
    </div>
    
    <div className="space-y-3 mb-10">
      {features.map((f: string, i: number) => (
        <div key={i} className="flex items-start gap-3">
          <CheckCircle2 className={`w-4 h-4 mt-0.5 ${highlighted ? 'text-black' : 'text-emerald-400'}`} />
          <span className="text-xs leading-tight">{f}</span>
        </div>
      ))}
    </div>
    
    <button className={`w-full py-4 rounded-xl font-bold transition-all ${highlighted ? 'bg-black text-white hover:bg-black/80' : 'bg-emerald-500 text-black hover:bg-emerald-400'}`}>
      Choose {title}
    </button>
  </div>
);

const Pricing = () => (
  <section id="pricing" className="py-24 px-6 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-6">Flexible, Outcome-Based Subscription Pricing</h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          We align to your P&L through outcome-based pricing. No per-token or per-API call fees.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <PricingCard 
          title="Basic"
          description="Ideal for teams beginning their process discovery and agentification journey."
          workflows="Up to 5 Active Workflows"
          data="50GB Process Data"
          features={[
            "Core business process discovery",
            "Basic RPA vs. AI triage",
            "Enterprise Agent Marketplace access",
            "Community support"
          ]}
        />
        <PricingCard 
          title="Advanced"
          highlighted={true}
          description="Built for scaling enterprises ready to automate complex, unstructured workflows."
          workflows="Up to 20 Active Workflows"
          data="150GB Process Data"
          features={[
            "Everything in Basic",
            "Multi-agent orchestration",
            "Unstructured data processing",
            "Hybrid AI Framework integration",
            "Real-time DTO performance monitoring"
          ]}
        />
        <PricingCard 
          title="Pro"
          description="For large-scale organizations requiring full process observability."
          workflows="Unlimited Active Workflows"
          data="500GB+ Process Data"
          features={[
            "Everything in Advanced",
            "Deep ERP/CRM embedded execution",
            "Human-in-the-Loop governance",
            "Continuous ML optimization",
            "Outcome-aligned strategic scaling"
          ]}
        />
      </div>
    </div>
  </section>
);
export default Pricing;