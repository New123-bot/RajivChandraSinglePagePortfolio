import { FileText, Download, Briefcase, GraduationCap, Award, FileSpreadsheet } from 'lucide-react';
import { motion } from 'motion/react';

export default function Resume() {
  
  const handleDownloadResume = () => {

    window.open('/rajiv.pdf', '_blank');
  
    const link = document.createElement('a');
  
    link.href = '/rajiv.pdf';
  
    link.download = 'RAJEEV_CHANDRA_K_RESUME.pdf';
  
    document.body.appendChild(link);
  
    link.click();
  
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-24 bg-[#05070A] relative overflow-hidden">
      {/* Ornaments */}
      <div className="absolute top-1/2 left-20 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 font-mono text-[10px] tracking-widest uppercase mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <FileText className="w-3" />
            VETTED QUALIFICATIONS
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white mb-4 uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
          >
            Interactive Resume
          </motion.h2>

          <motion.p
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
          >
            Review Rajeev Chandra's formal education and technical specializations, or easily print/download a copy of the curriculum vitae.
          </motion.p>
        </div>

        {/* Major Stylized Printable Document layout */}
        <div className="max-w-4xl mx-auto">
          
          {/* Main CV Mock Card */}
          <motion.div
            className="glass-panel overflow-hidden bg-white/5 border border-white/5 shadow-2xl relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            
            {/* Top document strip indicating Printable status */}
            <div className="bg-black/60 px-6 py-3.5 border-b border-white/5 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-wider font-bold text-slate-400 flex items-center gap-1.5 uppercase">
                <span className="w-2 h-2 rounded-full bg-orange-500" /> RAJEEV_CV_2026.pdf
              </span>
              <div className="flex gap-1 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
              </div>
            </div>

            {/* Simulated Sheet Body */}
            <div className="p-6 sm:p-10 text-left space-y-10" id="cv-sheet-body">
              
              {/* Sheet Header section */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-white/5 pb-8">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
                    RAJEEV CHANDRA K
                  </h3>
                  <p className="font-mono text-xs text-blue-400 font-medium uppercase mt-1 tracking-wider">
                    Full Stack Architect & Insurance Mitra Consultant
                  </p>
                  <p className="text-slate-400 text-xs mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    <span>📍 Kottayam / Kerala, India</span>
                    <span>✉️ rajivchandra7888@gmail.com</span>
                    <span>📞 917902523841</span>
                  </p>
                </div>
                {/* Floating summary stats */}
                <div className="flex flex-col gap-1 sm:text-right font-mono text-[10px] text-slate-500">
                  <span className="font-bold">TOTAL CODE EXP: 8+ YEARS</span>
                  <span className="font-bold">INSURANCE MITRA REG: LICENSED</span>
                  <span className="font-bold">COMPLETED PORTS: 40+ PLATFORMS</span>
                </div>
              </div>

              {/* Grid divide */}
              <div className="grid md:grid-cols-12 gap-8 items-start">
                
                {/* Left Mini Column: Core Skills, Qualifications, Credentials */}
                <div className="md:col-span-4 space-y-8 text-left">
                  
                  {/* Skill set matrix */}
                  <div>
                    <h4 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Award className="w-4 h-4 text-orange-400" /> Core Stack
                    </h4>
                    <div className="space-y-2">
                      {[
                        'PHP (Laravel & CI)',
                        'React.js Library',
                        'MySQL Optimization',
                        'Rest API Systems',
                        'Bootstrap & Tailwind',
                        'Tax Benefit Advisory',
                        'Life Risk Cover Audit'
                      ].map((sk) => (
                        <div key={sk} className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                          <span>{sk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Certifications and Licensure */}
                  <div>
                    <h4 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-blue-400" /> Credentials
                    </h4>
                    <div className="space-y-3 font-sans text-xs">
                      <div>
                        <span className="block font-bold text-slate-200 uppercase text-[11px]">SBI Life Life Mitra Code</span>
                        <span className="text-slate-500 text-[10px] font-mono">Licensed Investment Partner</span>
                      </div>
                      <div>
                        <span className="block font-bold text-slate-200 uppercase text-[11px]">Senior Software Eng Certification</span>
                        <span className="text-slate-500 text-[10px] font-mono">TIC Technologies and Solutions</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Right Big Column: Extended Experience & Education */}
                <div className="md:col-span-8 space-y-10 text-left md:border-l md:border-white/5 md:pl-8">
                  
                  {/* Experience block list */}
                  <div>
                    <h4 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-blue-400" /> Professional Experience
                    </h4>
                    <div className="space-y-6">

                    <div>
                        <div className="flex justify-between items-start gap-4">
                          <span className="font-bold text-sm text-slate-200 uppercase">Investment Advisor & Insurance Mitra</span>
                          <span className="text-[10px] font-mono text-orange-400 shrink-0 font-bold">2026 - PRESENT</span>
                        </div>
                        <span className="text-xs text-slate-500 block mb-2 font-bold uppercase">SBI Life Insurance Co. Ltd.</span>
                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Performing comprehensive personal financial modeling, wealth growth setups, Child future milestones plans, and assisting policyholders with death/medical claim processing audits.
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <span className="font-bold text-sm text-slate-200 uppercase">Freelance Laravel/CI Developer</span>
                          <span className="text-[10px] font-mono text-blue-400 shrink-0 font-bold">2023 - PRESENT</span>
                        </div>
                        <span className="text-xs text-slate-500 block mb-2 font-bold uppercase">Rajeev Chandra Consulting</span>
                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Engineering bespoke high-availability backend API layers, e-commerce checkouts, and clean admin platforms with React.js frontend interfaces. Optimize complex SQL databases to support high transaction volumes.
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <span className="font-bold text-sm text-slate-200 uppercase">Software Developer</span>
                          <span className="text-[10px] font-mono text-slate-400 shrink-0 font-bold">2019 - 2023</span>
                        </div>
                        <span className="text-xs text-slate-500 block mb-2 font-bold uppercase">TIC Technologies and Solutions</span>
                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Developed core modular business logic using CodeIgniter, CakePHP, and PHP Laravel frameworks. Managed administrative interfaces, SQL structures, AJAX integrations, and client support pipelines.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Education details */}
                  <div className="pt-2">
                    <h4 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-orange-400" /> Formal Education
                    </h4>
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <span className="font-bold text-xs sm:text-sm text-slate-200 uppercase">Bachelor of Engineering (B-Tech. Computer Science)</span>
                        <span className="text-[10px] font-mono text-slate-400 shrink-0">Graduated</span>
                      </div>
                      <span className="text-xs text-slate-500">Certified Software Architect, Multi-frame OOP architectures</span>
                    </div>
                  </div>

                </div>

              </div>

            </div>

            {/* Bottom CV download trigger ribbon */}
            <div className="bg-[#05070A] px-6 py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500 font-medium text-center sm:text-left">
                Get a clean copy of the detailed CV formatted for hiring.
              </span>
              <motion.button
                onClick={handleDownloadResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-display font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/10 cursor-pointer w-full sm:w-auto text-center uppercase tracking-wider"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Download className="w-3.5 h-3.5" />
                Download Resume
              </motion.button>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
