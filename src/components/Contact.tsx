import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';

import {
  collection,
  addDoc,
  serverTimestamp
} from 'firebase/firestore';

import { db } from '../firebase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'tech-dev', // 'tech-dev' or 'insurance'
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (!formData.name || !formData.email || !formData.message) {
  //     setErrorMessage('Please fill out the required fields.');
  //     return;
  //   }

  //   setErrorMessage('');
  //   setIsSubmitting(true);
    
  //   // Simulate real database form persistence/transmission
  //   setTimeout(() => {
  //     setIsSubmitting(false);
  //     setSubmitSuccess(true);
  //     setFormData({
  //       name: '',
  //       email: '',
  //       phone: '',
  //       category: 'tech-dev',
  //       subject: '',
  //       message: ''
  //     });

  //     // Clear announcement banner after 6 seconds
  //     setTimeout(() => setSubmitSuccess(false), 6000);
  //   }, 1500);
  // };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
  
    e.preventDefault();
  
    if (
      !formData.name ||
      !formData.email ||
      !formData.message
    ) {
  
      setErrorMessage(
        'Please fill out the required fields.'
      );
  
      return;
    }
  
    try {
  
      setErrorMessage('');
      setIsSubmitting(true);
  
      // 1. Save to Firestore
  
      await addDoc(
        collection(db, 'contact_messages'),
        {
          ...formData,
          createdAt: serverTimestamp(),
          status: 'new'
        }
      );
  
      // 2. Send Email
  
      await emailjs.send(
        'service_c9mjn4o',
        'template_ymr3wdq',
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          category: formData.category,
          subject: formData.subject,
          message: formData.message
        },
        'Z3jI_fQhYVghT_uA-'
      );
  
      setSubmitSuccess(true);
  
      setFormData({
        name: '',
        email: '',
        phone: '',
        category: 'tech-dev',
        subject: '',
        message: ''
      });
  
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 6000);
  
    } catch (error) {
  
      console.error(error);
  
      setErrorMessage(
        'Failed to send inquiry. Please try again.'
      );
  
    } finally {
  
      setIsSubmitting(false);
  
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#05070A] relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 font-mono text-[10px] tracking-widest uppercase mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <Send className="w-3" />
            DIRECT CHANNEL
          </motion.div>
          
          <motion.h2
            className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white mb-4 uppercase"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
          >
            Get In Touch
          </motion.h2>

          <motion.p
            className="text-slate-400 text-sm sm:text-base leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.2 }}
          >
            Submit an engineering proposal or request a tax-free financial cover callback. Rajeev replies to all inquiries within 12 working hours.
          </motion.p>
        </div>

        {/* Form Container Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Essential direct contacts */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <h3 className="font-display text-xl font-bold text-white mb-6 uppercase">
              Inquiry Information
            </h3>

            {/* Quick Interactive Items Cards */}
            <div className="space-y-4">
              {/* Mail Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="leading-snug">
                  <span className="block font-mono text-[10px] tracking-wider text-slate-500 uppercase">OFFICIAL EMAIL</span>
                  <a href="mailto:rajivchandra8999@gmail.com" className="font-sans font-semibold text-slate-200 hover:text-blue-400 transition-colors break-all text-sm mt-1 inline-block">
                    rajivchandra7888@gmail.com
                  </a>
                </div>
              </div>

              {/* Geographic Location Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="leading-snug">
                  <span className="block font-mono text-[10px] tracking-wider text-slate-500 uppercase">SERVICE AREA</span>
                  <span className="font-sans font-semibold text-slate-200 mt-1 block text-sm">
                    Kottayam / Kerala, India
                  </span>
                  <span className="text-[10px] text-slate-500 mt-0.5 block font-mono">Available for Remote Global Architectures</span>
                </div>
              </div>

              {/* Registered Phone/Claims Call Support */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-4">
                <div className="p-3 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="leading-snug flex-1">
                  <span className="block font-mono text-[10px] tracking-wider text-slate-500 uppercase">TELEPHONE ADVICE</span>
                  <span className="font-sans font-semibold text-slate-200 mt-1 block text-sm">
                    Consultation via WhatsApp & Phone : 917902523841
                  </span>
                  <span className="text-[10px] text-slate-500 mt-0.5 block font-mono">Scheduled Callback Support Available</span>
                </div>
              </div>
            </div>

            {/* Premium WhatsApp quick launcher button */}
            <div className="glass-panel p-5 bg-gradient-to-tr from-black/20 via-orange-950/10 to-black/30 border border-white/5">
              <div className="flex items-start gap-3.5 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500 mt-1 animate-pulse" />
                <div className="leading-tight">
                  <h4 className="font-display text-sm font-bold text-white uppercase">Need an Instant Response?</h4>
                  <p className="text-slate-400 text-xs mt-1">Start a direct secure chat connection on WhatsApp regarding your software stack or SBI Life policy needs.</p>
                </div>
              </div>
              <motion.a
                href="https://wa.me/917902523841" // Generic correct placeholder according to Guidelines
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-display font-bold text-xs transition-all w-full cursor-pointer shadow-lg shadow-orange-500/10 uppercase tracking-wider"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Custom WhatsApp Vector */}
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/>
                </svg>
                Chat on WhatsApp
              </motion.a>
            </div>
          </div>

          {/* Right Column: In-Page Consultation Request Form */}
          <div className="lg:col-span-7">
            <motion.div
              className="glass-panel p-6 sm:p-10 bg-white/5 border border-white/5 shadow-2xl relative"
              layout
            >
              
              <h3 className="font-display text-xl font-bold text-white text-left mb-6 uppercase">
                Consultation Proposal
              </h3>

              {/* Form submit output banner notification */}
              <AnimatePresence>
                {errorMessage && (
                  <motion.div
                    className="p-4 rounded-xl border border-red-500/20 bg-red-500/10 mb-6 flex items-start gap-3"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="text-left leading-normal text-xs sm:text-sm text-red-200">
                      {errorMessage}
                    </div>
                  </motion.div>
                )}

                {submitSuccess && (
                  <motion.div
                    className="p-4 rounded-xl border border-orange-500/20 bg-orange-500/10 mb-6 flex items-start gap-3"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                    <div className="text-left leading-normal text-xs sm:text-sm text-slate-200">
                      <span className="font-bold block text-orange-400">Proposal Transmitted Safely!</span>
                      Thank you. Your consultation ticket has been registered in the system. Rajeev Chandra K will write back shortly.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                
                {/* Form fields grid */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase text-slate-500 tracking-wider block font-bold">
                      Your Full Name <span className="text-blue-400 font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Balaji Rao"
                      className="w-full bg-black/40 hover:bg-black/50 border border-white/5 focus:border-blue-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase text-slate-500 tracking-wider block font-bold">
                      Email address <span className="text-blue-400 font-bold">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="e.g. balaji@gmail.com"
                      className="w-full bg-black/40 hover:bg-black/50 border border-white/5 focus:border-blue-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Phone field */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase text-slate-500 tracking-wider block font-bold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 99000 00000"
                      className="w-full bg-black/40 hover:bg-black/50 border border-white/5 focus:border-blue-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Category select block */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] uppercase text-slate-500 tracking-wider block font-bold">
                      Select Consultation Category
                    </label>
                    <div className="relative">
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full bg-black/40 hover:bg-black/50 border border-white/5 focus:border-blue-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-200 focus:outline-none transition-all cursor-pointer appearance-none"
                      >
                        <option value="tech-dev" className="bg-[#05070A]">Full Stack Web Development</option>
                        <option value="insurance" className="bg-[#05070A]">SBILife Life Mitra Insurance Advisory</option>
                        <option value="general" className="bg-[#05070A]">ERP/Admin Dashboard Upgrade</option>
                      </select>
                      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-2">
                  <label className="font-mono text-[9px] uppercase text-slate-500 tracking-wider block font-bold">
                    Inquiry Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Laravel E-commerce architecture setup / Term Plan advice"
                    className="w-full bg-black/40 hover:bg-black/50 border border-white/5 focus:border-blue-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all"
                  />
                </div>

                {/* Proposal Message box */}
                <div className="space-y-2">
                  <label className="font-mono text-[9px] uppercase text-slate-500 tracking-wider block font-bold">
                    Detailed Proposal / Outline <span className="text-blue-400 font-bold">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your timelines, tech-framework specifications, or family financial goals..."
                    className="w-full bg-black/40 hover:bg-black/50 border border-white/5 focus:border-blue-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit action block */}
                <div className="pt-2">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 cursor-pointer rounded-xl text-xs sm:text-sm font-display font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition-all duration-300 w-full uppercase tracking-wider"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                        Transmitting Ticket...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Consultation Ticket
                      </>
                    )}
                  </motion.button>
                </div>

              </form>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
