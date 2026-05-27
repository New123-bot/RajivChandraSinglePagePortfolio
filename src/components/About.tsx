import { Calendar, Briefcase, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { TIMELINE_DATA } from '../data';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="about" className="py-24 bg-[#05070A] relative overflow-hidden">
      {/* Absolute Decorative Circles */}
      <div className="absolute top-1/2 -right-24 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 font-mono text-[10px] tracking-widest uppercase mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <Briefcase className="w-3 h-3 text-blue-400" />
            PROFESSIONAL BACKGROUND
          </motion.div>
          
          <motion.h2
            className="text-3.5xl sm:text-4xl font-display font-black tracking-tight text-white mb-4 uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
          >
            About Rajeev Chandra K
          </motion.h2>

          <motion.p
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
          >
            Dual-domain specialist operating at the intersection of complex high-availability software platforms and comprehensive life insurance portfolio protection.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Extensive Bio & Credentials */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.div className="glass-panel p-6 sm:p-8" variants={itemVariants}>
              <h3 className="font-display text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-400" />
                Professional Summary
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                I am an accomplished, results-oriented **Full Stack Web Developer** and a licensed **SBILife Life Mitra Insurance Consultant** with over 8 years of multifaceted software building competence and verified advisory expertise.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                As a software engineer, I build high-intensity backend systems, database patterns, and modular React panels that streamline corporate workflows. Simultaneously, my financial advisory delivers peace of mind, family safety nets, and tax-efficient investments with SBI Life Insurance Co. Ltd.
              </p>
            </motion.div>

            {/* Core Values / Commitments */}
            <motion.div className="glass-panel p-6 sm:p-8 bg-gradient-to-br from-white/5 to-transparent border border-white/5" variants={itemVariants}>
              <h3 className="font-display text-lg font-bold text-white mb-4">Core Consulting Commitments</h3>
              <ul className="space-y-3.5">
                {[
                  '100% Transparency & High Integrity Code/Contracts',
                  'Optimized Database Design & Seamless React State Control',
                  'Family Financial Security Auditing & Secure Life Cover Matching',
                  'Proactive Client Support, Policy Renewals, and Claim Processing Help'
                ].map((val, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-snug">
                    <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    {val}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Stats Metrics under Sleek Theme */}
            <motion.div className="grid grid-cols-2 gap-4" variants={itemVariants}>
              <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
                <div className="text-3xl font-black font-display text-blue-400">8+ YRS</div>
                <div className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mt-0.5">Experience</div>
              </div>
              <div className="bg-white/5 border border-white/5 p-5 rounded-2xl">
                <div className="text-3xl font-black font-display text-orange-500">150+</div>
                <div className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mt-0.5">Saved Families</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Modern Timeline Segment */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-white mb-8 border-b border-white/5 pb-3 flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-blue-400" />
              Career Timeline
            </h3>

            {/* Vertical Timeline container */}
            <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 pl-6 sm:pl-8 space-y-12">
              {TIMELINE_DATA.map((event, idx) => (
                <motion.div
                  key={idx}
                  className="relative group cursor-default"
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  {/* Glowing vertical point identifier */}
                  <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center group-hover:border-cyan-400 transition-colors duration-300">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 group-hover:bg-cyan-400 transition-colors duration-300" />
                    </div>
                  </div>

                  {/* Year Tag floating above */}
                  <span className="inline-block font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-indigo-400 mb-2">
                    {event.year}
                  </span>

                  {/* Body Info */}
                  <h4 className="font-display text-lg font-bold text-slate-100 group-hover:text-white transition-colors">
                    {event.role}
                  </h4>
                  <p className="font-mono text-xs text-slate-400 font-medium mb-3">
                    {event.company}
                  </p>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                    {event.description}
                  </p>

                  {/* Skills tagged dynamically */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {event.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900/80 border border-slate-800/60 text-slate-400 group-hover:text-slate-200 group-hover:border-slate-700 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
