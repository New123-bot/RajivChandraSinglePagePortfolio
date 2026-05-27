import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextSlide = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  // Optional: Auto slider to elevate dynamic presentation
  useEffect(() => {
    const interval = setInterval(nextSlide, 8000);
    return () => clearInterval(interval);
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.45, ease: 'easeOut' }
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      transition: { duration: 0.45, ease: 'easeIn' }
    })
  };

  const activeTestimonial = TESTIMONIALS_DATA[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-[#05070A] relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-10 left-12 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-12 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 font-mono text-[10px] tracking-widest uppercase mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <MessageSquareIcon className="w-3" />
            CLIENT ENDORSEMENTS
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white mb-4 uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
          >
            Sincere Testimonials
          </motion.h2>

          <motion.p
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
          >
            Hear from corporate directors, health professionals, and company founders regarding the efficiency, speed, and high trustworthiness of Rajeev Chandra K.
          </motion.p>
        </div>

        {/* Carousel Deck Container */}
        <div className="relative py-8 px-2 max-w-4xl mx-auto">
          
          {/* Main Card Slider Frame */}
          <div className="relative min-h-[340px] sm:min-h-[280px] md:min-h-[250px] bg-white/5 backdrop-blur-md rounded-3xl border border-white/5 p-8 sm:p-12 overflow-hidden flex flex-col justify-between items-center text-center shadow-2xl">
            {/* Massive background quote mark background accent */}
            <Quote className="absolute -top-4 -left-4 w-32 h-32 text-white/5 select-none" />
            <Quote className="absolute -bottom-4 -right-4 w-32 h-32 text-white/5 rotate-180 select-none" />

            <div className="relative z-15 w-full flex-1 flex flex-col justify-center items-center">
              
              {/* Star Rating Panel */}
              <div className="flex gap-1 mb-6">
                {[...Array(activeTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-orange-500 fill-orange-500" />
                ))}
              </div>

              {/* Changing testimonial quote list */}
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeTestimonial.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full flex-1 flex flex-col items-center justify-center"
                >
                  <p className="text-slate-200 text-sm sm:text-base md:text-lg italic font-sans leading-relaxed tracking-wide max-w-2xl px-2">
                    "{activeTestimonial.text}"
                  </p>
                </motion.div>
              </AnimatePresence>

            </div>

            {/* Testimonial Client Info Block at bottom */}
            <div className="mt-8 border-t border-white/5 pt-6 w-full flex flex-col sm:flex-row items-center justify-center gap-4">
              
              {/* Initials Avatar custom layout */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-orange-500 p-0.5 shadow-md shadow-blue-500/10">
                <div className="w-full h-full rounded-full bg-[#05070A] flex items-center justify-center">
                  <span className="text-white text-sm font-display font-black">
                    {activeTestimonial.avatar}
                  </span>
                </div>
              </div>

              {/* Client titles */}
              <div className="text-center sm:text-left leading-none">
                <span className="block font-display text-sm font-bold text-white tracking-tight uppercase">
                  {activeTestimonial.name}
                </span>
                <span className="block font-mono text-[9px] text-slate-400 mt-1 uppercase tracking-wider font-bold">
                  {activeTestimonial.role} {activeTestimonial.company ? `• ${activeTestimonial.company}` : ''}
                </span>
              </div>

            </div>

          </div>

          {/* Controller Indicator Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 sm:-left-12 z-20">
            <button
              onClick={prevSlide}
              className="p-3.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 hover:text-white text-slate-400 transition-all cursor-pointer shadow-lg shadow-black/15 flex items-center justify-center"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-12 z-20">
            <button
              onClick={nextSlide}
              className="p-3.5 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 hover:text-white text-slate-400 transition-all cursor-pointer shadow-lg shadow-black/15 flex items-center justify-center"
              aria-label="Next Review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Carousel Dots Markers underneath */}
        <div className="flex gap-2 justify-center mt-6">
          {TESTIMONIALS_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > activeIndex ? 1 : -1);
                setActiveIndex(idx);
              }}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'bg-blue-500 w-8'
                  : 'bg-white/10 w-2.5 hover:bg-white/20'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

// Temporary icon resolver
function MessageSquareIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  );
}
