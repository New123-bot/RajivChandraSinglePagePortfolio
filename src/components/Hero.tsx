import React from 'react';
import { ArrowRight, Code, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  profileImageUrl?: string;
}

export default function Hero({ profileImageUrl }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 overflow-hidden bg-[#05070A] pb-16 lg:pb-0"
    >
      {/* Absolute Decorative Circles & Gradients */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 blur-[120px]" />
      <div className="absolute bottom-1/4 -left-20 w-[320px] h-[320px] bg-indigo-500/5 blur-[100px]" />
      <div className="absolute top-1/3 left-1/3 w-[250px] h-[250px] bg-orange-500/3 blur-[90px]" />

      {/* Grid Pattern Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Top Interactive Accent Badge */}
            <motion.div className="mb-6 flex" variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-spin" />
                <span className="text-[11px] font-mono tracking-wider font-semibold uppercase flex items-center gap-1.5">
                  Dual Portfolio <span className="text-blue-400 font-bold">●</span> Software & Protection
                </span>
              </div>
            </motion.div>

            {/* Premium Category Flag */}
            <motion.span 
              className="text-blue-400 font-mono text-sm tracking-widest mb-4 block uppercase font-semibold"
              variants={itemVariants}
            >
              // Full Stack Specialist & licensed advisor
            </motion.span>

            {/* Major Prominent Name Heading */}
            <motion.h1
              className="font-display text-5xl sm:text-6xl lg:text-[72px] font-black tracking-tight text-white mb-6 leading-[1.1]"
              variants={itemVariants}
            >
              <span className="hero-coding-span">Coding <br/>Solutions,</span> <br/>
              <span className="hero-securing-span text-slate-500 italic block mt-1">Securing Lives.</span>
            </motion.h1>

            {/* Specialist Taglines Cards */}
            <motion.div className="space-y-4 mb-8" variants={itemVariants}>
              <div className="flex items-start gap-4">
                <div className="mt-1 flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-blue-400 shrink-0 shadow-lg">
                  <Code className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-100 leading-snug">
                    Full Stack Web Developer
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-medium font-mono">
                    Laravel <span className="text-slate-700">•</span> React <span className="text-slate-700">•</span> CodeIgniter Architect
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-orange-500 shrink-0 shadow-lg">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-100 leading-snug">
                    SBILife Life Mitra Insurance Advisor
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-medium font-mono">
                    Certified Wealth & Protection Advisor saving families' futures
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Paragraph Introduction */}
            <motion.p
              className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8 max-w-xl"
              variants={itemVariants}
            >
              Bridging the gap between robust software architecture and comprehensive financial security through expert web development and SBILife insurance advisory.
            </motion.p>

            {/* CTA control block */}
            <motion.div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              variants={itemVariants}
            >
              <a
                href="#portfolio"
                onClick={(e) => scrollToSection(e, '#portfolio')}
                className="flex items-center justify-center text-center py-4 px-8 bg-blue-600 rounded-xl font-bold text-white shadow-lg shadow-blue-900/25 hover:bg-blue-700 transition-all text-sm uppercase tracking-wider"
              >
                View Projects
              </a>

              <a
                href="#sbilife"
                onClick={(e) => scrollToSection(e, '#sbilife')}
                className="flex items-center justify-center text-center py-4 px-8 bg-white/5 border border-white/10 rounded-xl font-bold text-white hover:bg-white/10 transition-all text-sm uppercase tracking-wider"
              >
                Insurance Portal
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="flex items-center justify-center text-center text-xs font-mono font-bold text-blue-400 hover:text-white transition-all uppercase tracking-widest underline underline-offset-4"
              >
                Connect Menu
              </a>
            </motion.div>
          </motion.div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              className="relative w-full max-w-sm sm:max-w-md aspect-square flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
            >
              {/* Spinning/pulsing graphic lines behind mockup */}
              <div className="absolute inset-0 rounded-full border border-dashed border-white/5 animate-[spin_120s_linear_infinite]" />
              <div className="absolute -inset-4 rounded-full border border-dotted border-white/5 animate-[spin_80s_linear_infinite]" />

              {/* Central Glowing Shield Wrapper */}
              <div className="relative z-10 w-full h-full bg-white/5 border border-white/5 rounded-3xl backdrop-blur-md shadow-2xl p-6 sm:p-8 overflow-hidden glow-indigo">
                
                {/* Decorative Tech Grid */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

                {/* Simulated Beautiful Tech Workspace Profile */}
                <div className="relative h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-slate-500 tracking-wider">// STATUS: OPERATIONAL</span>
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/10 text-blue-400 font-mono text-[9px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                      SECURE PORT
                    </div>
                  </div>

                  {/* Profile Layout Card Graphic styled elegantly */}
                  <div className="my-10 text-center flex flex-col items-center">
                    <div className="relative mb-4">
                      {/* Avatar Image with premium custom gradient avatar frame */}
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-400 p-0.5 shadow-xl relative overflow-hidden flex items-center justify-center">
                        <div className="w-full h-full rounded-2xl bg-[#05070A] flex items-center justify-center overflow-hidden">
                          {profileImageUrl ? (
                            <img 
                              src={profileImageUrl} 
                              alt="Rajeev Chandra K Portrait" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <span className="text-3xl font-display font-extrabold bg-gradient-to-tr from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
                              RK
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Interactive Float Badges on Avatar */}
                      <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-1.5 rounded-md shadow-md">
                        <Code className="w-4 h-4" />
                      </div>
                      <div className="absolute -top-1 -left-2 bg-orange-500 text-white p-1.5 rounded-md shadow-md">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                    </div>

                    <h4 className="font-display text-xl font-bold text-white tracking-tight uppercase">Rajeev Chandra K</h4>
                    <p className="font-mono text-[10px] text-blue-400 mt-1 uppercase tracking-widest">Developer & Financial Advisor</p>
                    
                    <div className="mt-4 flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 text-orange-500 fill-orange-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                      ))}
                      <span className="font-mono text-[9px] tracking-wider text-slate-500 ml-1.5">5.0 Client Rating</span>
                    </div>
                  </div>

                  {/* Float Stats metrics layout */}
                  <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                    <div className="text-left">
                      <p className="font-mono text-[9px] text-slate-500">TECHNICAL FOCUS</p>
                      <p className="text-xs font-semibold text-slate-200 mt-0.5 font-mono">Laravel / React / CI</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[9px] text-slate-500">INSURANCE COVER</p>
                      <p className="text-xs font-semibold text-orange-400 mt-0.5 font-mono">SBI Life Insurance Mitra</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Extra micro-badges floating around visual element (for high startup premium style) */}
              <motion.div
                className="absolute shadow-lg -right-6 top-10 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#05070A]/90 border border-white/5 backdrop-blur-md"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Zap className="w-4 h-4 text-orange-400" />
                <div className="text-left leading-none">
                  <span className="block font-display text-[11px] font-bold text-white uppercase tracking-wider">9x Rapid Systems</span>
                  <span className="font-mono text-[9px] text-slate-500">Fast Backend Engines</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute shadow-lg -left-8 bottom-16 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#05070A]/90 border border-white/5 backdrop-blur-md"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <div className="text-left leading-none">
                  <span className="block font-display text-[11px] font-bold text-white uppercase tracking-wider">Family Safe audit</span>
                  <span className="font-mono text-[9px] text-slate-500">Direct Mitigation Audits</span>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
