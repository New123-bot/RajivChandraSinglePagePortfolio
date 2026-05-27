import { useState } from 'react';
import { Cpu, Server, Database, ShieldAlert, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILLS_DATA } from '../data';
import { Skill } from '../types';

interface SkillsProps {
  skills?: Skill[];
}

export default function Skills({ skills = SKILLS_DATA }: SkillsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'backend' | 'frontend' | 'database' | 'insurance'>('all');

  const filteredSkills = activeTab === 'all'
    ? skills
    : skills.filter((skill) => skill.category === activeTab || (activeTab === 'database' && skill.category === 'other'));

  const tabs = [
    { id: 'all', name: 'All Expertise', icon: Layers },
    { id: 'backend', name: 'Backend Architect', icon: Server },
    { id: 'frontend', name: 'Frontend Eng.', icon: Cpu },
    { id: 'database', name: 'Systems & APIs', icon: Database },
    { id: 'insurance', name: 'SBI Life Insurance', icon: ShieldAlert }
  ];

  return (
    <section id="skills" className="py-24 bg-[#05070A] border-y border-white/5 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-12 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 font-mono text-[10px] tracking-widest uppercase mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <Cpu className="w-3 h-3 text-blue-400" />
            CORE CAPABILITIES
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white mb-4 uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
          >
            Expertise & Specialties
          </motion.h2>

          <motion.p
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
          >
            Over eight years of engineering high-performance software modules coupled with professional insurance certifications to deliver comprehensive solutions.
          </motion.p>
        </div>

        {/* Categories Tab Controller (Stops layouts from getting cluttered) */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-display font-bold transition-all duration-300 cursor-pointer uppercase tracking-wider ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10 border border-blue-500/30'
                    : 'bg-white/5 text-slate-400 hover:text-slate-100 hover:bg-white/10 border border-white/5'
                }`}
              >
                <TabIcon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Dynamic Skill Cards Grid with entry animations */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const isInsuranceSkill = skill.category === 'insurance';
              const progressColor = isInsuranceSkill 
                ? 'bg-gradient-to-r from-orange-500 to-amber-400' 
                : 'bg-gradient-to-r from-blue-500 to-indigo-400';
              const shadowGlow = isInsuranceSkill 
                ? 'hover:border-orange-500/20 shadow-orange-500/3' 
                : 'hover:border-blue-500/20 shadow-blue-500/3';
              const textColorClass = isInsuranceSkill ? 'text-orange-400' : 'text-blue-400';

              return (
                <motion.div
                  key={skill.name}
                  className={`glass-panel p-6 cursor-default transition-all duration-350 bg-white/5 flex flex-col justify-between ${shadowGlow}`}
                  layout
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display font-bold text-sm sm:text-base text-slate-100 leading-tight">
                        {skill.name}
                      </span>
                      <span className={`text-[11px] font-mono font-bold ${textColorClass}`}>
                        {skill.level}%
                      </span>
                    </div>

                    {/* Metadata Subheading Category */}
                    <span className="font-mono text-[9px] uppercase text-slate-500 tracking-wider">
                      {skill.category === 'backend' && 'Backend Logic'}
                      {skill.category === 'frontend' && 'Frontend Interaction'}
                      {skill.category === 'database' && 'DBMS & SQL Layer'}
                      {skill.category === 'insurance' && 'Protection Portfolio'}
                      {skill.category === 'other' && 'Operational APIs'}
                    </span>
                  </div>

                  {/* Progress Slide bar */}
                  <div className="pt-2">
                    <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        className={`h-full rounded-full ${progressColor}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Extra Quick Highlight Badges Footer */}
        <div className="mt-14 p-6 rounded-3xl bg-white/5 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left leading-tight">
            <h4 className="font-display text-sm font-bold text-slate-200 uppercase tracking-wide">Need specific custom stacks?</h4>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">Rajeev has built custom dashboard architectures on CakePHP, React standalone systems, and raw database optimization.</p>
          </div>
          <button
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 rounded-full bg-white text-black hover:bg-blue-600 hover:text-white text-xs font-bold transition-all cursor-pointer whitespace-nowrap uppercase tracking-wider shadow"
          >
            Inquire Technical Setup
          </button>
        </div>

      </div>
    </section>
  );
}
