// import React, { useState } from 'react';
import React, { useState, useEffect } from 'react';
import { 
  X, Lock, Unlock, AlertCircle, 
  Cpu, Layers, FolderGit2, Image as ImageIcon
} from 'lucide-react';
import { Skill, ServiceItem, ProjectItem } from '../types';

import SkillsTab from './SkillsTab';
import ServicesTab from './ServicesTab';
import ProjectsTab from './ProjectsTab';
import ProfileTab from './ProfileTab';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';

import { auth } from '../firebase';


interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  skills: Skill[];
  services: ServiceItem[];
  projects: ProjectItem[];
  profileImage: string;
  onUpdateSkills: (skills: Skill[]) => void;
  onUpdateServices: (services: ServiceItem[]) => void;
  onUpdateProjects: (projects: ProjectItem[]) => void;
  onUpdateProfileImage: (image: string) => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  skills,
  services,
  projects,
  profileImage,
  onUpdateSkills,
  onUpdateServices,
  onUpdateProjects,
  onUpdateProfileImage
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // const [passcode, setPasscode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  
  // Active Management Tab
  const [activeSubTab, setActiveSubTab] = useState<'skills' | 'services' | 'projects' | 'profile'>('skills');

  useEffect(() => {

    const fetchProfileImage = async () => {
  
      try {
  
        const docRef = doc(db, 'profile', 'mainProfile');
  
        const snapshot = await getDoc(docRef);
  
        if (snapshot.exists()) {
  
          const data = snapshot.data();
  
          onUpdateProfileImage(data.image || '');
        }
  
      } catch (error) {
  
        console.error('Error fetching profile image:', error);
      }
    };
  
    fetchProfileImage();
  
  }, []);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
  
        if (user) {
  
          const adminRef = doc(
            db,
            'admins',
            user.uid
          );
  
          const adminSnap =
            await getDoc(adminRef);
  
          if (
            adminSnap.exists() &&
            adminSnap.data().role === 'admin' &&
            adminSnap.data().active === true
          ) {
  
            setIsAuthenticated(true);
  
          } else {
  
            setIsAuthenticated(false);
          }
  
        } else {
  
          setIsAuthenticated(false);
        }
      }
    );
  
    return () => unsubscribe();
  
  }, []);

  const handleLogin = async (
    e: React.FormEvent
  ) => {
  
    e.preventDefault();
  
    try {
  
      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
  
      const user = userCredential.user;

      const adminRef = doc(
        db,
        'admins',
        user.uid
      );
  
      const adminSnap =
        await getDoc(adminRef);
  
      if (
        adminSnap.exists() &&
        adminSnap.data().role === 'admin' &&
        adminSnap.data().active === true
      ) {
  
        setIsAuthenticated(true);
        setAuthError('');
  
      } else {
  
        setAuthError(
          'You are not authorized.'
        );
  
        await signOut(auth);
      }
  
    } catch (error) {
  
      console.error(error);
  
      setAuthError(
        'Invalid email or password.'
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-150 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-hidden">
      
      {/* Outer border container */}
      <div className="relative w-full max-w-5xl h-[90vh] bg-slate-950 border border-white/10 rounded-3xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(37,99,235,0.15)] animate-scaleIn">
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold uppercase tracking-wider">
              Protected Controller
            </span>
            <h2 className="font-display font-black text-lg text-white uppercase tracking-tight">
              Website Admin Engine
            </h2>
          </div>
          
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/15 text-slate-400 hover:text-white transition-all cursor-pointer"
            title="Close Admin Panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auth screening layer OR dashboard */}
        {!isAuthenticated ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 max-w-md mx-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/10">
              <Lock className="w-6 h-6 text-white" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-display font-bold text-xl text-white uppercase">Authentication Required</h3>
              <p className="text-slate-400 text-xs sm:text-sm">
                Enter the master manager credentials to modify card collections. 
              </p>
            </div>

            <form onSubmit={handleLogin} className="w-full space-y-4">
      
                <div className="space-y-4">

                {/* Email Input */}
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter admin email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all font-bold"
                    autoFocus
                  />
                </div>

                {/* Password Input */}
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all font-bold"
                  />
                </div>

                </div>

              {authError && (
                <div className="flex items-center gap-2 px-3.5 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs justify-center animate-shake">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-display font-bold text-xs uppercase tracking-wider text-white shadow-lg shadow-blue-600/10 hover:shadow-blue-500/20 active:scale-[0.98] transition-all cursor-pointer"
              >
                Unlock Administrator Console
              </button>
            </form>
          </div>
        ) : (
          /* Main Authorized Admin Dashboard */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Left controller sidebar tabs */}
            <div className="w-full md:w-64 bg-slate-900 border-r border-white/5 flex flex-col py-4 gap-1 shrink-0">
              <span className="px-5 pb-3 font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Collections</span>
              
              <button
                onClick={() => setActiveSubTab('skills')}
                className={`flex items-center gap-3 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-left transition-colors cursor-pointer ${
                  activeSubTab === 'skills' 
                    ? 'bg-blue-600/10 text-blue-400 border-l-2 border-blue-500 font-extrabold' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Cpu className="w-4 h-4 shrink-0" />
                <span>Skills Card Pile ({skills.length})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('services')}
                className={`flex items-center gap-3 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-left transition-colors cursor-pointer ${
                  activeSubTab === 'services' 
                    ? 'bg-blue-600/10 text-blue-400 border-l-2 border-blue-500 font-extrabold' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>Services Showcase ({services.length})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('projects')}
                className={`flex items-center gap-3 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-left transition-colors cursor-pointer ${
                  activeSubTab === 'projects' 
                    ? 'bg-blue-600/10 text-blue-400 border-l-2 border-blue-500 font-extrabold' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <FolderGit2 className="w-4 h-4 shrink-0" />
                <span>Projects Portfolio ({projects.length})</span>
              </button>

              <button
                onClick={() => setActiveSubTab('profile')}
                className={`flex items-center gap-3 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-left transition-colors cursor-pointer ${
                  activeSubTab === 'profile' 
                    ? 'bg-blue-600/10 text-blue-400 border-l-2 border-blue-500 font-extrabold' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <ImageIcon className="w-4 h-4 shrink-0 text-amber-400" />
                <span>Home Branding Image</span>
              </button>

              <div className="mt-auto px-5 pt-4 border-t border-white/5 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-mono uppercase tracking-widest font-bold">
                  <Unlock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>Session Live</span>
                </div>
                <button
                  
                  onClick={async () => {

                    await signOut(auth);
                  
                    setIsAuthenticated(false);
                  
                    setEmail('');
                    setPassword('');
                  }}
                  className="py-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white text-[10px] font-mono uppercase tracking-wider transition-all hover:bg-red-950/20 hover:text-red-400 hover:border-red-500/20 cursor-pointer"
                >
                  Terminate lock
                </button>
              </div>
            </div>

            {/* Right main workspace workspace container */}
            <div className="flex-1 flex flex-col overflow-y-auto p-6 bg-[#040609] space-y-8">
              
              {/* SKILLS WORKSPACE */}
              {activeSubTab === 'skills' && (
                <SkillsTab 
                  skills={skills} 
                  onUpdateSkills={onUpdateSkills} 
                />
              )}

              {/* SERVICES WORKSPACE */}
              {activeSubTab === 'services' && (
                <ServicesTab 
                  services={services} 
                  onUpdateServices={onUpdateServices} 
                />
              )}

              {/* PROJECTS WORKSPACE */}
              {activeSubTab === 'projects' && (
                <ProjectsTab 
                  projects={projects} 
                  onUpdateProjects={onUpdateProjects} 
                />
              )}

              {/* HOME BRANDING / IMAGE WORKSPACE */}
              {activeSubTab === 'profile' && (
                <ProfileTab 
                  profileImage={profileImage} 
                  onUpdateProfileImage={onUpdateProfileImage} 
                />
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
