import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, UserCheck } from 'lucide-react';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPrompted, setHasPrompted] = useState(false);

  // HARDCODED FOR TESTING - CHANGE THIS
  const phoneNumber = '917902523841'; // Your real number
  const agentName = 'Rajiv Chandra';
  const agentInitials = 'RC';
  const welcomeMessage = 'Welcome, How can I help you today?';
  const chatButtonText = 'Start WhatsApp Chat';
  
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen && !hasPrompted) {
        setIsOpen(true);
        setHasPrompted(true);
      }
    }, 10000);
    return () => clearTimeout(timer);
  }, [isOpen, hasPrompted]);

  const getWhatsAppLink = (text: string) => {
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  };

  const preFilledText = encodeURIComponent(
    'Hello Rajiv, I would like to inquire your services.'
  );

  // Log to verify
  console.log("Active Phone Number:", phoneNumber);
  console.log("Full Link:", `https://wa.me/${phoneNumber}?text=${preFilledText}`);

  return (

    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end mb-14">
      {/* Mini Support Box Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-emerald-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 bg-slate-950 rounded-full flex items-center justify-center border border-emerald-500 overflow-hidden">
                  <span className="font-bold text-sm text-emerald-400">{agentInitials}</span>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-950 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{agentName}</h4>
                  <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                    <UserCheck className="w-3 h-3" /> Typically replies in 5m
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-emerald-100 hover:text-white p-1 hover:bg-emerald-700/60 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bubble contents */}
            <div className="p-4 bg-slate-950 space-y-3 max-h-60 overflow-y-auto">
              <div className="flex flex-col space-y-1 max-w-[85%] self-start bg-slate-900 p-3 rounded-2xl rounded-tl-none border border-slate-800">
                <p className="text-xs text-slate-300">
                  {welcomeMessage}
                </p>
                <span className="text-[9px] text-slate-500 text-right">Just now</span>
              </div>
            </div>

            {/* Footer chat box link */}
            <div className="p-3 bg-slate-900 border-t border-slate-850">
              <a
                href={`https://wa.me/${phoneNumber}?text=${preFilledText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl tracking-wider uppercase transition-colors shadow-lg shadow-emerald-500/10"
              >
                <Send className="w-3.5 h-3.5" /> {chatButtonText}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Circle Trigger */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl focus:outline-none transition-colors border border-emerald-500/20"
        id="whatsapp-floating-btn"
      >
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
        </span>
        <MessageSquare className="w-6 h-6 animate-pulse-slow" />
      </motion.button>
    </div>
  );
}