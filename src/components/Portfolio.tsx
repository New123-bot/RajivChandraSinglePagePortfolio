import { ExternalLink, Code2, FolderGit2, Star, Calendar, MessageSquare, TrendingUp, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data';
import { ProjectItem } from '../types';

interface PortfolioProps {
  projects?: ProjectItem[];
}

// Helper component to render beautiful realistic vector mockup interfaces in CSS.
// This is custom, futuristic, and runs instantly in sandbox environments.
function ProjectMockup({ id }: { id: string }) {
  if (id === 'real-estate-web') {
    return (
      <div className="w-full h-full bg-slate-950 p-4 font-sans text-left flex flex-col justify-between select-none">
        {/* Navigation */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
          <span className="font-display font-black text-xs text-indigo-400 uppercase tracking-widest flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-cyan-400" /> ELITE SPACES
          </span>
          <div className="flex gap-2">
            <span className="w-6 h-1.5 bg-slate-800 rounded-full" />
            <span className="w-4 h-1.5 bg-slate-800 rounded-full" />
          </div>
        </div>
        {/* Main Frame */}
        <div className="mt-2.5 flex-1 grid grid-cols-2 gap-2">
          {/* Main House Card Graphic */}
          <div className="bg-slate-900 rounded-lg p-2 border border-slate-800 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-1.5 right-1.5 px-1 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[7px] font-mono font-bold">
              $1.2M
            </div>
            {/* House Vector Shape */}
            <div className="aspect-[4/3] bg-gradient-to-br from-indigo-500/10 to-indigo-500/20 rounded border border-indigo-500/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-400/55" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <div className="mt-2 leading-none">
              <span className="block text-[8px] font-bold text-slate-200">The Glass Villa</span>
              <span className="text-[6px] text-slate-500">Beverly Hills, CA</span>
            </div>
          </div>
          {/* List panel */}
          <div className="flex flex-col gap-1.5">
            <div className="bg-slate-900 border border-slate-900 rounded-lg p-1.5 flex items-center justify-between">
              <div className="leading-none">
                <span className="text-[7px] font-bold text-slate-300">Penthouse Suite</span>
                <p className="text-[5px] text-slate-500 mt-0.5">Downtown NY</p>
              </div>
              <span className="text-[7px] font-bold text-emerald-400">$840K</span>
            </div>
            <div className="bg-slate-900 border border-slate-900 rounded-lg p-1.5 flex items-center justify-between">
              <div className="leading-none">
                <span className="text-[7px] font-bold text-slate-300">Azure Mansion</span>
                <p className="text-[5px] text-slate-500 mt-0.5">Miami, FL</p>
              </div>
              <span className="text-[7px] font-bold text-emerald-400">$3.4M</span>
            </div>
            {/* Quick analytics card vector */}
            <div className="flex-1 bg-gradient-to-tr from-indigo-950/20 to-cyan-950/20 border border-slate-900/60 rounded-lg p-1.5 flex flex-col justify-between">
              <span className="text-[6px] font-mono text-cyan-400 tracking-wider">MONTHLY TRANSACTIONS</span>
              <div className="flex items-end gap-1 h-6">
                <span className="bg-cyan-500/40 w-full h-2 rounded-t" />
                <span className="bg-indigo-500/50 w-full h-4 rounded-t" />
                <span className="bg-cyan-500/60 w-full h-3 rounded-t" />
                <span className="bg-indigo-500/40 w-full h-4.5 rounded-t" />
                <span className="bg-cyan-500/80 w-full h-5.5 rounded-t" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'job-portal') {
    return (
      <div className="w-full h-full bg-slate-950 p-4 font-sans text-left flex flex-col justify-between select-none">
        {/* Navigation */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
          <div className="flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span className="font-display font-bold text-[8px] text-slate-200">TALENT TRACK</span>
          </div>
          <span className="text-[8px] text-slate-500 font-mono">1,024 ACTIVE JOBS</span>
        </div>
        {/* Recruitment Board */}
        <div className="mt-3 flex-1 flex flex-col gap-2">
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                <span className="text-[8px] font-bold text-indigo-400">CI</span>
              </div>
              <div className="leading-none">
                <span className="text-[8px] font-bold text-slate-200">Senior Laravel Architect</span>
                <p className="text-[6px] text-slate-500 mt-1 flex items-center gap-1">
                  <span>Apex Tech</span> <span className="text-slate-800">•</span> <span>Remote</span>
                </p>
              </div>
            </div>
            <span className="text-[7px] font-bold text-indigo-400 px-1.5 py-0.5 rounded bg-indigo-500/10">$90k - $125k</span>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <span className="text-[8px] font-bold text-emerald-400">R</span>
              </div>
              <div className="leading-none">
                <span className="text-[8px] font-bold text-slate-200">Lead React Frontend Developer</span>
                <p className="text-[6px] text-slate-500 mt-1 flex items-center gap-1">
                  <span>Byte Labs</span> <span className="text-slate-800">•</span> <span>Hybrid</span>
                </p>
              </div>
            </div>
            <span className="text-[7px] font-bold text-emerald-400 px-1.5 py-0.5 rounded bg-emerald-500/10">$110k - $140K</span>
          </div>

          {/* Activity status bar */}
          <div className="grid grid-cols-2 gap-2 mt-1">
            <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-900/80 flex items-center justify-between">
              <span className="text-[6px] text-slate-500 font-mono">APPLICATIONS</span>
              <span className="text-[9px] font-bold font-mono text-cyan-400">4,380</span>
            </div>
            <div className="bg-slate-900 p-1.5 rounded-lg border border-slate-900/80 flex items-center justify-between">
              <span className="text-[6px] text-slate-500 font-mono">HIRED TODAY</span>
              <span className="text-[9px] font-bold font-mono text-emerald-400">+12</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'doctor-appointment') {
    return (
      <div className="w-full h-full bg-slate-950 p-4 font-sans text-left flex flex-col justify-between select-none">
        {/* Navigation */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
          <span className="font-display font-extrabold text-[9px] text-cyan-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" /> CARE SYNC
          </span>
          <div className="h-4 w-12 bg-slate-900 border border-slate-800 rounded flex items-center justify-center">
            <span className="text-[6px] font-bold text-slate-400 font-mono">MAY 2026</span>
          </div>
        </div>
        {/* Medical Schedule Panel */}
        <div className="mt-3 flex-1 grid grid-cols-7 gap-1">
          {/* Mini Calendar days view */}
          {[24, 25, 26, 27, 28, 29, 30].map((day, idx) => {
            const isToday = day === 27;
            const bgClass = isToday ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-slate-900 border-slate-900 text-slate-400';
            return (
              <div key={day} className={`aspect-[4/5] rounded border flex flex-col items-center justify-center leading-none ${bgClass}`}>
                <span className="text-[5px] uppercase font-mono">{['S','M','T','W','T','F','S'][idx]}</span>
                <span className="text-[8px] font-bold mt-1">{day}</span>
              </div>
            );
          })}
        </div>
        {/* Patient booking mock */}
        <div className="bg-slate-900/85 border border-slate-800/80 rounded-lg p-2 mt-2.5 flex items-center justify-between">
          <div className="leading-none">
            <span className="text-[8px] font-bold text-slate-100">Dr. Sarah Jenkins</span>
            <p className="text-[6px] text-indigo-400 mt-1 flex items-center gap-1">
              <Calendar className="w-1.5 h-1.5 inline text-indigo-400" /> 10:30 AM <span className="text-slate-800">•</span> Cardiology
            </p>
          </div>
          <span className="text-[6px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">CONFIRMED</span>
        </div>
      </div>
    );
  }

  if (id === 'ecommerce-web') {
    return (
      <div className="w-full h-full bg-slate-950 p-4 font-sans text-left flex flex-col justify-between select-none">
        {/* Navigation */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
          <span className="font-display font-black text-[9px] text-amber-500 uppercase tracking-wider">URBANCART</span>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center relative">
              <span className="text-[5px] text-slate-400 font-bold">🛒</span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-indigo-500 flex items-center justify-center text-[5px] text-white font-mono font-bold">
                2
              </span>
            </div>
          </div>
        </div>
        {/* Ecommerce grid */}
        <div className="mt-2.5 flex-1 grid grid-cols-2 gap-2">
          <div className="bg-slate-900 border border-slate-900 rounded-lg p-1.5 flex flex-col justify-between">
            <div className="aspect-square bg-gradient-to-tr from-amber-500/10 to-amber-500/20 rounded border border-amber-500/20 flex items-center justify-center">
              <span className="text-[12px] text-amber-500/50">🎧</span>
            </div>
            <div className="mt-1.5 leading-none">
              <span className="text-[7px] font-medium text-slate-300">AeroBuds Pro</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[8px] font-black text-white">$149</span>
                <span className="text-[6px] text-slate-500 line-through">$199</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-900 rounded-lg p-1.5 flex flex-col justify-between">
            <div className="aspect-square bg-gradient-to-tr from-cyan-500/10 to-cyan-500/20 rounded border border-cyan-500/20 flex items-center justify-center">
              <span className="text-[12px] text-cyan-500/50">⌚</span>
            </div>
            <div className="mt-1.5 leading-none">
              <span className="text-[7px] font-medium text-slate-300">Titan Watch Fit</span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[8px] font-black text-white">$299</span>
                <span className="text-[6px] text-slate-400 text-[6px] text-emerald-400">Saved 12%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'erp-app') {
    return (
      <div className="w-full h-full bg-slate-950 p-4 font-sans text-left flex flex-col justify-between select-none">
        {/* Navigation */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
          <span className="font-display font-extrabold text-[8px] text-white flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-indigo-500 flex items-center justify-center text-[5px] text-white font-mono">SF</span> SYNCFLOW ERP
          </span>
          <div className="flex gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          </div>
        </div>
        {/* Analytics line dashboard graphics */}
        <div className="mt-2.5 flex-1 flex flex-col justify-between gap-1.5">
          <div className="bg-slate-900 rounded-lg p-2 border border-slate-800 flex-1 flex flex-col justify-between relative overflow-hidden">
            <div className="flex justify-between">
              <span className="text-[6px] font-mono text-slate-400">REVENUE OVERVIEW</span>
              <span className="text-[7px] font-bold text-emerald-400 font-mono">+18.4%</span>
            </div>
            {/* Visual graph path */}
            <div className="h-10 w-full relative flex items-end">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0 25 Q15 10, 30 18 T60 8 T80 15 T100 5 L100 30 L0 30 Z" fill="url(#grad)" stroke="#6366f1" strokeWidth="1.5" />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          {/* Mini progress tracker */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 flex items-center justify-between">
            <span className="text-[6px] font-mono text-slate-400">PROJECT COMPLETION:</span>
            <span className="text-[7px] font-bold text-indigo-400">82%</span>
          </div>
        </div>
      </div>
    );
  }

  // default: business-portfolio mock
  return (
    <div className="w-full h-full bg-slate-950 p-4 font-sans text-left flex flex-col justify-between select-none">
      {/* Navigation */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
        <span className="font-display font-bold text-[9px] text-white">PROTECH</span>
        <div className="flex items-center gap-1.5">
          <span className="w-4 h-1 bg-slate-800 rounded" />
          <span className="w-3 h-1 bg-indigo-500 rounded" />
        </div>
      </div>
      {/* Layout grid overlay with beautiful display graphics */}
      <div className="mt-3 flex-1 flex flex-col justify-center text-center px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-indigo-500/25 blur-xl rounded-full" />
        <div className="relative z-10 leading-tight">
          <span className="text-[12px] font-extrabold text-white">BEYOND IMAGINATION</span>
          <p className="text-[6px] text-slate-400 mt-1 max-w-[120px] mx-auto">Providing comprehensive enterprise consulting models worldwide with absolute precision.</p>
        </div>
        <button className="relative z-10 mx-auto mt-2.5 px-3 py-1 bg-indigo-600 rounded text-[5px] text-white font-mono font-bold tracking-wider">
          GET STARTED
        </button>
      </div>
    </div>
  );
}

export default function Portfolio({ projects = PORTFOLIO_DATA }: PortfolioProps) {
  return (
    <section id="portfolio" className="py-24 bg-[#05070A] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-12 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 font-mono text-[10px] tracking-widest uppercase mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <FolderGit2 className="w-3 h-3 text-blue-400" />
            ENGINEERED WORKS
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white mb-4 uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
          >
            Projects Portfolio
          </motion.h2>

          <motion.p
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
          >
            A high-growth selective showcase of responsive client applications, specialized ERP management units, and robust backend systems engineered by Rajeev.
          </motion.p>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => {
            const isInsurance = project.category.includes('Insurance') || project.category.includes('SBI');
            const primaryColorClass = isInsurance ? 'text-orange-400' : 'text-blue-400';
            const borderHoverClass = isInsurance ? 'hover:border-orange-500/10' : 'hover:border-blue-500/10';

            return (
              <motion.div
                key={project.id}
                className={`glass-panel overflow-hidden bg-white/5 border border-white/5 hover:border-white/15 group hover:shadow-2xl flex flex-col justify-between transition-all duration-300 ${borderHoverClass}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-55px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
              >
                
                {/* Project Top: Custom Vector Mockup Panel */}
                <div className="aspect-[16/10] bg-[#05070A] p-3 rounded-t-xl overflow-hidden border-b border-white/5 relative">
                  {/* Simulated browser navigation dot row */}
                  <div className="absolute top-2 left-4 flex gap-1 z-20">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                  </div>
                  <div className="w-full h-full rounded-lg overflow-hidden border border-white/5">
                    <ProjectMockup id={project.id} />
                  </div>
                </div>

                {/* Project Info Block */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${primaryColorClass} block mb-1`}>
                      {project.category}
                    </span>
                    
                    <h3 className="font-display text-lg font-bold text-slate-100 group-hover:text-white mb-3 uppercase">
                      {project.title}
                    </h3>
                    
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Tags and CTA Links row */}
                  <div>
                    {/* Dynamic Tags */}
                    <div className="flex flex-wrap gap-1 mb-5">
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span key={tIdx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/40 border border-white/5 text-slate-500 font-bold">
                          #{tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/40 border border-white/5 text-slate-600 font-bold">
                          +{project.tags.length - 3} More
                        </span>
                      )}
                    </div>

                    {/* Operational links mock */}
                    <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                      <button
                        onClick={() => {
                          const contactEl = document.querySelector('#contact');
                          if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        Inquire Setup
                      </button>

                      <button
                        onClick={() => {
                          const contactEl = document.querySelector('#contact');
                          if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase ${primaryColorClass} hover:text-white transition-colors ml-auto cursor-pointer`}
                      >
                        <span>Request Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
