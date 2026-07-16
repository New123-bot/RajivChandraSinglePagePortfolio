import { ShieldCheck, Heart, Coins, Users, ArrowUpRight, CheckCircle, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

export default function SBILife() {
  const securityPillars = [
    {
      title: 'Life Insurance Advisor',
      description: 'Comprehensive, tax-advantaged pure term protection that covers the financial future of your dependents, clearing outstanding assets or liabilities.',
      icon: Heart,
      color: 'from-emerald-500 to-teal-400',
      tag: 'Pure Cover'
    },
    {
      title: 'Financial Protection Systems',
      description: 'Custom wealth frameworks with guaranteed income streams, designed to insulate your lifestyle, shield businesses, and provide emergency liquid funds.',
      icon: ShieldCheck,
      color: 'from-blue-500 to-cyan-400',
      tag: 'Security'
    },
    {
      title: 'Family & Goal Security',
      description: 'Milestone protection funds engineered specifically to cover child higher-education costs, wedding milestones, and emergency wellness payouts.',
      icon: Users,
      color: 'from-indigo-500 to-indigo-400',
      tag: 'Family'
    },
    {
      title: 'Wealth & Investment Mitra',
      description: 'Smart growth policies backing financial goals with compound interest returns, steady savings options, and highly flexible settlement maturities.',
      icon: Coins,
      color: 'from-amber-500 to-yellow-400',
      tag: 'Wealth'
    }
  ];

  return (
    <section id="sbilife" className="py-24 bg-[#05070A] relative overflow-hidden">
      {/* Absolute ambient lights fitting insurance styling (Orange & Blue) */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />

      {/* Grid Mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Layout split: Left Intro and Right Pillars */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Description and Main CTA */}
          <div className="lg:col-span-5 text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-orange-400 font-mono text-[10px] tracking-widest uppercase">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
              SBI LIFE MITRA INSURED
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white leading-tight uppercase">
              Protect Your Future with SBILife Wealth Mitra Advice
            </h2>

            <p className="text-slate-400 text-sm leading-relaxed">
              Family is your absolute highest priority. As a registered, certified **SBI Life Insurance Life Mitra advisor**, Rajeev Chandra K operates with elite transparency and high client dedication to customize terms covering life risks, investment optimization, and wealth preservation.
            </p>

            {/* Quick trust metrics row */}
            <div className="py-2.5 border-y border-white/5 grid grid-cols-2 gap-4">
              <div className="leading-none text-left">
                <span className="block font-display text-2xl font-black text-orange-400">98.4%</span>
                <span className="font-mono text-[9px] text-slate-500 uppercase mt-1 inline-block font-bold">Maturity Settlements</span>
              </div>
              <div className="leading-none text-left">
                <span className="block font-display text-2xl font-black text-blue-500">100%</span>
                <span className="font-mono text-[9px] text-slate-500 uppercase mt-1 inline-block font-bold">Hassle-Free Audits</span>
              </div>
            </div>

            {/* Clear Advantages list */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                <CheckCircle className="w-4.5 h-4.5 text-orange-500 shrink-0 mt-0.5" />
                <span>**Tax Benefits**: Zero liability on claim premiums under Sec 80C and tax-exempt payouts under Sec 10(10D).</span>
              </div>
              <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                <CheckCircle className="w-4.5 h-4.5 text-orange-500 shrink-0 mt-0.5" />
                <span>**Flexible Premium Terms**: Multi-term modes (yearly, compounding, single-premium).</span>
              </div>
            </div>

            {/* Magnificent CTA button opens in new tab */}
            <div className="pt-6">
              <motion.a
                href="https://rajeevchandrak992311236.lifemitra.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 cursor-pointer rounded-xl text-xs sm:text-sm font-display font-bold text-white bg-orange-600 hover:bg-orange-700 shadow-xl shadow-orange-500/10 group transition-all duration-300 w-full sm:w-auto text-center justify-center border border-orange-500/20 uppercase tracking-wider"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Visit My SBILife Life Mitra Page
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.a>
              <span className="block text-[9px] text-slate-500 font-mono mt-2 select-none">
                *Opens official Mitra portal in a safe sandboxed tab
              </span>
            </div>
          </div>

          {/* Right Column Pillars Cards Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {securityPillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  className="glass-panel p-5 sm:p-6 bg-white/5 border border-white/5 flex flex-col justify-between group text-left shadow-lg hover:border-orange-500/10"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="space-y-4">
                    {/* Visual Badge + Icon row */}
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-300 group-hover:text-orange-400 group-hover:bg-orange-500/5 transition-all duration-300`}>
                        <IconComponent className="w-5 h-5 text-orange-400" />
                      </div>
                      <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-500 border border-white/5 rounded px-1.5 py-0.5">
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-lg text-slate-100 group-hover:text-white leading-tight uppercase">
                      {pillar.title}
                    </h3>

                    <p className="text-slate-400 text-xs leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Micro link trigger */}
                  <div className="mt-6 pt-3 border-t border-white/5 flex items-center gap-1 text-[10px] font-mono font-bold uppercase text-orange-400 group-hover:text-white select-none">
                    <span>Expert Advice Protection</span>
                    <ArrowUpRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Micro SBI policy helper card footer */}
        <div className="mt-16 p-4 sm:p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row items-center gap-4 text-left">
          <div className="p-3 bg-orange-500/10 rounded-xl text-orange-400 shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-display font-bold text-sm text-slate-200 uppercase tracking-wide font-display">Policy Renewal or Claim Consultation?</h4>
            <p className="text-slate-500 text-xs mt-0.5">Request a zero-commitment callback. Rajeev K. assists clients in submitting SBI documentation, policy claims, and medical tracking files swiftly.</p>
          </div>
          <button
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-5 py-2 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 font-display font-bold text-xs border border-orange-500/20 transition-all ml-auto cursor-pointer whitespace-nowrap uppercase tracking-wider"
          >
            Request Life Call
          </button>
        </div>

      </div>
    </section>
  );
}
