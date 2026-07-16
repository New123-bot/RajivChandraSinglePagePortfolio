import React, { useState, useEffect } from 'react';
import { Menu, X, Code2, ShieldAlert, FileDown, PhoneCall, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeSection: string;
  onOpenAdmin: () => void;
}

export default function Navbar({ activeSection, onOpenAdmin }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('light');
    localStorage.setItem('theme', 'dark');
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'SBI Life', href: '#sbilife' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
  
    const targetElement = document.querySelector(href);
  
    if (targetElement) {
  
      // Close mobile menu first
      setIsOpen(false);
  
      // Wait for drawer animation to finish
      setTimeout(() => {
  
        const navbar = document.getElementById('top-navbar');
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
  
        const elementTop =
          targetElement.getBoundingClientRect().top + window.scrollY;
  
        const offsetPosition = elementTop - navbarHeight;
  
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
  
      }, 300); // matches drawer animation duration
    }
  };

  return (
    <header
      id="top-navbar"
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'top-4 max-w-7xl mx-auto rounded-2xl bg-white/5 border border-white/10 shadow-xl backdrop-blur-md px-2'
          : 'top-0 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <motion.a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-3 group cursor-pointer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-400 shadow-md group-hover:shadow-blue-500/20 transition-all duration-300">
              <span className="text-white font-bold font-display text-lg">R</span>
              {/* Small glow ring */}
              <div className="absolute inset-0 rounded-lg border border-white/20 scale-100 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-semibold tracking-tight text-white uppercase text-sm sm:text-base">
                RAJEEV <span className="text-blue-400">CHANDRA K</span>
              </span>
              <span className="text-[9px] font-mono text-slate-400 font-medium group-hover:text-blue-400 transition-colors duration-200 uppercase tracking-widest flex items-center gap-1">
                <Code2 className="w-2.5 h-2.5 inline text-blue-400" /> DEV & PROTECTION MITRA
              </span>
            </div>
          </motion.a>

          {/* Nav Actions (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1 bg-white/5 p-1 px-2 rounded-full border border-white/5 min-w-0">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`px-4 py-2 whitespace-nowrap shrink-0 text-[11px] font-display font-semibold uppercase tracking-wider rounded-full cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-900/10'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

          {/* Quick CTA Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.a
              href="#sbilife"
              onClick={(e) => handleLinkClick(e, '#sbilife')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 hover:bg-white/10 cursor-pointer text-xs font-display font-medium text-slate-300 border border-white/10 rounded-full transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-orange-500" />
              SBI Life Advisory
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="flex items-center gap-1.5 px-6 py-2 cursor-pointer text-xs font-display font-bold text-black bg-white rounded-full hover:bg-blue-400 hover:text-white transition-all duration-300 shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              HIRE ME
            </motion.a>

            <motion.button
              onClick={onOpenAdmin}
              className="p-2 ml-1 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-center shadow-md shrink-0"
              title="Open Admin Panel"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Lock className="w-3.5 h-3.5 text-blue-400" />
            </motion.button>
          </div>

          {/* Hamburger (Mobile) */}
          <div className="flex lg:hidden items-center gap-2">
            <motion.button
              onClick={onOpenAdmin}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-center shadow-md shrink-0 focus:outline-none"
              title="Open Admin Panel"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Lock className="w-4 h-4 text-blue-400" />
            </motion.button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
              aria-expanded={isOpen}
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden fixed inset-x-0 top-20 bg-[#05070A]/95 backdrop-blur-lg border-b border-white/10 shadow-2xl z-40 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`block px-4 py-3 text-sm font-display font-semibold uppercase tracking-wider rounded-xl transition-colors ${
                      isActive
                        ? 'bg-blue-600/15 text-blue-400 border-l-4 border-blue-500 pl-3'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <div className="pt-4 border-t border-white/5 flex flex-col gap-2">
                <a
                  href="#sbilife"
                  onClick={(e) => handleLinkClick(e, '#sbilife')}
                  className="flex items-center justify-center gap-1.5 w-full py-3 text-xs font-display font-medium text-slate-300 rounded-xl bg-white/5 border border-white/10"
                >
                  <ShieldAlert className="w-4 h-4 text-orange-500" />
                  SBI Life Advisory
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="flex items-center justify-center gap-1.5 w-full py-3 text-xs font-display font-bold text-black rounded-xl bg-white hover:bg-blue-600 hover:text-white"
                >
                  HIRE ME
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
