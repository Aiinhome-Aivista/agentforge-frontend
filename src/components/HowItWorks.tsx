
import { motion } from 'motion/react';
import { 
  Activity, 
  Zap, 
  BarChart3
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, index }: { icon: any, title: string, description: string, index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="glass p-8 rounded-2xl hover:bg-white/10 transition-all group"
  >
    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-black transition-all">
      <Icon className="w-6 h-6 text-emerald-400 group-hover:text-inherit" />
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-white/60 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const HowItWorks = () => (
  <section id="how-it-works" className="py-24 px-6 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-6">How It Works: The Agentic Transformation Framework</h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Our platform bridges the gap between raw operational data and autonomous execution through a rigorous three-step process.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard 
          index={0}
          icon={Activity}
          title="1. Unearth the Trueness"
          description="Utilize advanced business process discovery algorithms to ingest event logs. We create a Digital Twin of an Organization (DTO) to give you complete process observability."
        />
        <FeatureCard 
          index={1}
          icon={BarChart3}
          title="2. Analyze & Score"
          description="Evaluate workflows using our Three-Axis Scoring model: Variability, Risk, and Volume. We triage between traditional RPA and AI Agentification."
        />
        <FeatureCard 
          index={2}
          icon={Zap}
          title="3. Deploy & Execute"
          description="Move from insight to autonomous execution in our 90-Day Velocity program. Follow our 6-step lifecycle: Ingestion to Evaluation."
        />
      </div>
    </div>
  </section>
);
export default HowItWorks;