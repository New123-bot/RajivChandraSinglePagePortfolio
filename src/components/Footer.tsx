import React from 'react';
import { Mail, ArrowUp, Lock } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onOpenAdmin: () => void;
}

export default function Footer({ onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'SBILife Advisor', href: '#sbilife' },
    { name: 'My Resume', href: '#resume' },
    { name: 'Contact Me', href: '#contact' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#05070A] border-t border-white/5 pt-16 pb-12 relative overflow-hidden text-left">
      {/* Decorative ambient backdrop light */}
      <div className="absolute bottom-0 right-1/4 w-80 h-40 bg-blue-500/5 rounded-full blur-3xl select-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid layout */}
        <div className="grid md:grid-cols-12 gap-8 pb-12 border-b border-white/5">
          
          {/* Brand Left Box */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-display font-black text-white bg-gradient-to-r from-blue-500 to-orange-500 rounded px-2.5 py-1">
                RK
              </span>
              <span className="font-display font-bold text-lg text-slate-100 uppercase tracking-tight">
                RAJEEV CHANDRA K
              </span>
            </div>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Providing enterprise-level Laravel / CodeIgniter web applications alongside licensed SBI Life Insurance wealth mitigation advisory.
            </p>

            {/* Social SVGs Row */}
            <div className="flex items-center gap-3 font-bold">
              {/* Github SVG */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white border border-white/5 flex items-center justify-center text-slate-400 transition-colors cursor-pointer"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>

              {/* LinkedIn SVG */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white border border-white/5 flex items-center justify-center text-slate-400 transition-colors cursor-pointer"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* Mail link */}
              <a
                href="mailto:rajivchandra8999@gmail.com"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white border border-white/5 flex items-center justify-center text-slate-400 transition-colors cursor-pointer"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links middle */}
          <div className="md:col-span-4">
            <h4 className="font-display text-xs font-bold text-slate-300 uppercase tracking-widest mb-6">
              Menu Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-slate-400 hover:text-white text-xs sm:text-sm cursor-pointer transition-colors uppercase font-mono tracking-wider text-[10px]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact help line right Column */}
          <div className="md:col-span-3">
            <h4 className="font-display text-xs font-bold text-slate-300 uppercase tracking-widest mb-6">
              Consultancy Hours
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm font-sans text-slate-400">
              <p>Monday - Friday:</p>
              <p className="font-mono text-slate-200">9:30 AM - 6:30 PM (IST)</p>
              <p className="pt-2">Saturday Advice:</p>
              <p className="font-mono text-slate-200">10:00 AM - 2:00 PM (IST)</p>
            </div>
          </div>

        </div>

        {/* Sub bottom row: copyright + scroll-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] sm:text-xs text-slate-500">
          <div>
            © {currentYear} RAJEEV CHANDRA K. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Bangalore, IN</span>
            <button
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-blue-400 transition-colors cursor-pointer uppercase font-bold"
            >
              <Lock className="w-3 h-3 text-blue-500/80" />
              <span>Manager Portal</span>
            </button>
            <a
              href="#top-navbar"
              onClick={handleScrollTop}
              className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors cursor-pointer group uppercase font-bold"
            >
              <span>Back To Top</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
