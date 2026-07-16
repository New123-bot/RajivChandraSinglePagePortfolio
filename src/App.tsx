/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import SBILife from './components/SBILife';
import Resume from './components/Resume';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import AdminPanel from './admin/AdminPanel';

import { Sparkles, ShieldCheck } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_DATA } from './data';
import { Skill, ServiceItem, ProjectItem } from './types';
import { db } from './firebase';

import {
  collection,
  getDocs
} from 'firebase/firestore';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Synced local and persistent states for customizable items

  const [skills, setSkills] = useState<Skill[]>([]);

  const fetchSkills = async () => {
    try {
  
      const querySnapshot = await getDocs(
        collection(db, 'skills')
      );
  
      const firebaseSkills: Skill[] =
        querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Skill, 'id'>)
        }));
  
      setSkills(firebaseSkills);
  
    } catch (error) {
      console.error('Error fetching skills:', error);
    }
  };

  const [services, setServices] = useState<ServiceItem[]>([]);

  const [projects, setProjects] = useState<ProjectItem[]>([]);

  const [profileImage, setProfileImage] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('rajeev_profile_image');
      return saved || '';
    } catch {
      return '';
    }
  });

  const handleUpdateSkills = (newSkills: Skill[]) => {
    setSkills(newSkills);
  };

  const handleUpdateServices = (newServices: ServiceItem[]) => {
    setServices(newServices);
  };

  const handleUpdateProjects = (
    newProjects: ProjectItem[]
  ) => {
    setProjects(newProjects);
  };

  const handleUpdateProfileImage = (newImage: string) => {
    setProfileImage(newImage);
    localStorage.setItem('rajeev_profile_image', newImage);
  };

  useEffect(() => {

    fetchSkills();
  
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
  
    return () => clearTimeout(timer);
  
  }, []);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const querySnapshot = await getDocs(
          collection(db, 'services')
        );
  
        const fetchedServices: ServiceItem[] =
          querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...(doc.data() as Omit<ServiceItem, 'id'>)
          }));
  
        setServices(fetchedServices);
  
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };
  
    fetchServices();
  }, []);

  useEffect(() => {

    const fetchProjects = async () => {
  
      try {
  
        const querySnapshot = await getDocs(
          collection(db, 'projects')
        );
  
        const firebaseProjects: ProjectItem[] =
          querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...(doc.data() as Omit<ProjectItem, 'id'>)
          }));
  
        setProjects(firebaseProjects);
  
      } catch (error) {
  
        console.error(
          'Error fetching projects:',
          error
        );
  
      }
  
    };
  
    fetchProjects();
  
  }, []);

  // Performance-optimized Scroll-Spy Intersection Observer
  useEffect(() => {
    if (loading) return;

    const sections = ['home', 'about', 'skills', 'services', 'portfolio', 'sbilife', 'resume', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset checking around top margin

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading]);

  // Temporary Section Toggles
  const SHOW_TESTIMONIALS = false;

  return (
    <div className="relative text-slate-100 bg-[#05070A] min-h-screen selection:bg-blue-500/30 selection:text-white">
      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Launch Screen loading state with custom styled indicator lines */
          <motion.div
            key="preloader"
            className="fixed inset-0 bg-[#05070A] z-100 flex flex-col items-center justify-center p-4"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            {/* Absolute radial backglow */}
            <div className="absolute w-[450px] h-[450px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/5 to-emerald-500/10 rounded-full blur-3xl animate-pulse" />

            <div className="relative text-center space-y-6 max-w-sm z-10">
              {/* Pulsing Loading Monogram Logo with spinning ring */}
              <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 rounded-3xl border-2 border-dashed border-indigo-500/30 animate-[spin_60s_linear_infinite]" />
                <div className="absolute -inset-2.5 rounded-full border border-dotted border-emerald-500/20 animate-[spin_40s_linear_infinite]" />
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-emerald-500 p-0.5 shadow-2xl">
                  <div className="w-full h-full rounded-2xl bg-slate-950 flex items-center justify-center">
                    <span className="text-2xl font-display font-extrabold text-white">RK</span>
                  </div>
                </div>
              </div>

              {/* Taglines loading animation */}
              <div className="space-y-2">
                <h3 className="font-display font-black text-white text-base tracking-widest uppercase">
                  RAJEEV CHANDRA K
                </h3>
                <p className="font-mono text-[10px] text-slate-500 tracking-wider uppercase flex items-center justify-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  INITIATING DEV & INS CHANNELS
                </p>
              </div>

              {/* Progress indicator segment */}
              <div className="w-48 mx-auto h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-950">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
              </div>

              {/* Quality subtexts */}
              <span className="block font-mono text-[9px] text-slate-600 uppercase flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-500/50" /> SECURE HANDSHAKES VALIDATED
              </span>
            </div>
          </motion.div>
        ) : (
          /* Normal content viewport after launching */
          <motion.div
            key="application-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen"
          >
            {/* Sticky Header Navbar */}
            <Navbar activeSection={activeSection} onOpenAdmin={() => setIsAdminOpen(true)} />

            {/* Main scrollable body chapters */}
            <main className="flex-1">
              <Hero profileImageUrl={profileImage} />
              <About />
              <Skills skills={skills} />
              <Services services={services} />
              <Portfolio projects={projects} />
              <SBILife />
              <Resume />
              {SHOW_TESTIMONIALS && <Testimonials />}
              <Contact />
            </main>

            {/* Footer and Floats */}
            <Footer onOpenAdmin={() => setIsAdminOpen(true)} />
            <WhatsAppButton />
            <ScrollToTop />

            {/* Admin Console Control Panel */}
            <AdminPanel
              isOpen={isAdminOpen}
              onClose={() => setIsAdminOpen(false)}
              skills={skills}
              services={services}
              projects={projects}
              profileImage={profileImage}
              onUpdateSkills={handleUpdateSkills}
              onUpdateServices={handleUpdateServices}
              onUpdateProjects={handleUpdateProjects}
              onUpdateProfileImage={handleUpdateProfileImage}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
