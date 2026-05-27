import { 
  Globe, 
  Layers, 
  LayoutDashboard, 
  Code, 
  Cpu, 
  HeartHandshake, 
  ShieldAlert, 
  TrendingUp, 
  Check, 
  ArrowUpRight 
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { ServiceItem } from '../types';

interface ServicesProps {
  services?: ServiceItem[];
}

// Custom Lucide dynamic icon resolver
const iconMap: { [key: string]: any } = {
  Globe: Globe,
  Layers: Layers,
  LayoutDashboard: LayoutDashboard,
  Code: Code,
  Cpu: Cpu,
  HeartHandshake: HeartHandshake,
  ShieldAlert: ShieldAlert,
  TrendingUp: TrendingUp
};

export default function Services({ services = SERVICES_DATA }: ServicesProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="services" className="py-24 bg-[#05070A] relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 font-mono text-[10px] tracking-widest uppercase mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <Layers className="w-3 h-3 text-blue-400" />
            PROFESSIONAL SERVICES
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white mb-4 uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
          >
            Dual Services Showcase
          </motion.h2>

          <motion.p
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
          >
            Choose from enterprise-class backend website engineering or licensed, expert, secure financial protections designed to safeguard your families.
          </motion.p>
        </div>

        {/* Services Showcase Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || Code;
            const isInsurance = service.category === 'insurance';
            const accentBgClass = isInsurance
              ? 'group-hover:text-orange-400 group-hover:bg-orange-500/10 border-orange-500/20'
              : 'group-hover:text-blue-400 group-hover:bg-blue-500/10 border-blue-500/20';
            const borderHoverClass = isInsurance
              ? 'hover:border-orange-500/20 hover:shadow-orange-500/3'
              : 'hover:border-blue-500/20 hover:shadow-blue-500/3';
            const bulletColor = isInsurance ? 'text-orange-500' : 'text-blue-500';

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className={`glass-panel p-6 bg-white/5 relative group flex flex-col justify-between transition-all duration-300 ${borderHoverClass}`}
                whileHover={{ y: -6 }}
              >
                {/* Visual Category Label */}
                <div className="absolute top-4 right-4 text-[9px] font-mono tracking-widest uppercase font-bold text-slate-500">
                  {service.category === 'insurance' ? 'Financial' : 'Software'}
                </div>

                {/* Service Card Top */}
                <div>
                  {/* Icon Block */}
                  <div className={`inline-flex items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-slate-400 mb-6 transition-all duration-300 ${accentBgClass}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-slate-100 group-hover:text-white transition-colors duration-200 mb-2 leading-snug uppercase">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Service Highlights / Benefits list */}
                <div>
                  <div className="border-t border-white/5 pt-4 mb-6 space-y-2.5">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${bulletColor}`} />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* Micro Trigger Button */}
                  <button
                    onClick={() => {
                      const target = isInsurance ? '#sbilife' : '#contact';
                      const element = document.querySelector(target);
                      if (element) {
                        const offset = 80;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.scrollY - offset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className={`w-full flex items-center justify-between text-left text-[11px] font-mono font-bold tracking-wider uppercase group-hover:text-white transition-all cursor-pointer ${
                      isInsurance ? 'text-orange-400' : 'text-blue-400'
                    }`}
                  >
                    <span>{isInsurance ? 'Inquire Policy' : 'App Request'}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
