import React, { useState } from 'react';
import { 
  X, Lock, Unlock, Plus, Trash2, Edit2, Check, AlertCircle, Save, 
  Cpu, Layers, FolderGit2, Code, ShieldAlert, Globe, LayoutDashboard, HeartHandshake, TrendingUp, Image as ImageIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Skill, ServiceItem, ProjectItem } from '../types';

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
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  
  // Active Management Tab
  const [activeSubTab, setActiveSubTab] = useState<'skills' | 'services' | 'projects' | 'profile'>('skills');

  // Edit / Input States
  const [editingIndex, setEditingIndex] = useState<number | null>(null); // For Skills
  const [editingId, setEditingId] = useState<string | null>(null); // For Services & Projects

  // Forms states
  const [skillForm, setSkillForm] = useState<Partial<Skill>>({
    name: '',
    level: 80,
    category: 'backend'
  });

  const [serviceForm, setServiceForm] = useState<Partial<ServiceItem>>({
    title: '',
    description: '',
    icon: 'Code',
    category: 'tech',
    benefits: []
  });
  const [benefitInput, setBenefitInput] = useState('');

  const [projectForm, setProjectForm] = useState<Partial<ProjectItem>>({
    title: '',
    category: '',
    description: '',
    tags: [],
    image: 'business_mockup',
    liveUrl: '',
    githubUrl: ''
  });
  const [tagsInput, setTagsInput] = useState('');

  // Icon selections for services
  const availableIcons = ['Globe', 'Layers', 'LayoutDashboard', 'Code', 'Cpu', 'HeartHandshake', 'ShieldAlert', 'TrendingUp'];
  const projectMockupTypes = ['real-estate-web', 'job-portal', 'doctor-appointment', 'ecommerce-web', 'erp-app', 'business-mockup'];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'admin123') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect system passcode. Attempt logged.');
    }
  };

  // --- CRUD SKILLS ---
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillForm.name?.trim()) return;
    
    const newSkill: Skill = {
      name: skillForm.name.trim(),
      level: Number(skillForm.level) || 50,
      category: skillForm.category || 'backend'
    };

    onUpdateSkills([...skills, newSkill]);
    setSkillForm({ name: '', level: 80, category: 'backend' });
  };

  const handleUpdateSkill = (index: number, updatedSkill: Skill) => {
    const nextList = [...skills];
    nextList[index] = updatedSkill;
    onUpdateSkills(nextList);
    setEditingIndex(null);
  };

  const handleDeleteSkill = (index: number) => {
    const filtered = skills.filter((_, i) => i !== index);
    onUpdateSkills(filtered);
  };

  // --- CRUD SERVICES ---
  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.title?.trim()) return;

    const benefitsArray = benefitInput
      .split(',')
      .map(b => b.trim())
      .filter(b => b.length > 0);

    const newService: ServiceItem = {
      id: `service-${Date.now()}`,
      title: serviceForm.title.trim(),
      description: serviceForm.description || '',
      icon: serviceForm.icon || 'Code',
      category: serviceForm.category || 'tech',
      benefits: benefitsArray.length > 0 ? benefitsArray : ['Expert consultant implementation', 'Secured reliability']
    };

    onUpdateServices([...services, newService]);
    setServiceForm({ title: '', description: '', icon: 'Code', category: 'tech', benefits: [] });
    setBenefitInput('');
  };

  const handleStartEditService = (service: ServiceItem) => {
    setEditingId(service.id);
    setServiceForm(service);
    setBenefitInput(service.benefits.join(', '));
  };

  const handleSaveServiceEdit = (id: string) => {
    const benefitsArray = benefitInput
      .split(',')
      .map(b => b.trim())
      .filter(b => b.length > 0);

    const nextList = services.map(srv => {
      if (srv.id === id) {
        return {
          ...srv,
          title: serviceForm.title?.trim() || srv.title,
          description: serviceForm.description || srv.description,
          icon: serviceForm.icon || srv.icon,
          category: serviceForm.category || srv.category,
          benefits: benefitsArray.length > 0 ? benefitsArray : srv.benefits
        };
      }
      return srv;
    });

    onUpdateServices(nextList);
    setEditingId(null);
    setServiceForm({ title: '', description: '', icon: 'Code', category: 'tech', benefits: [] });
    setBenefitInput('');
  };

  const handleDeleteService = (id: string) => {
    const filtered = services.filter(srv => srv.id !== id);
    onUpdateServices(filtered);
  };

  // --- CRUD PROJECTS ---
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title?.trim()) return;

    const tagsArray = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const newProject: ProjectItem = {
      id: `project-${Date.now()}`,
      title: projectForm.title.trim(),
      category: projectForm.category || 'React.js, Tailwind',
      description: projectForm.description || '',
      tags: tagsArray.length > 0 ? tagsArray : ['React', 'Web App'],
      image: projectForm.image || 'business_mockup',
      liveUrl: projectForm.liveUrl || undefined,
      githubUrl: projectForm.githubUrl || undefined
    };

    onUpdateProjects([...projects, newProject]);
    setProjectForm({ title: '', category: '', description: '', tags: [], image: 'business_mockup', liveUrl: '', githubUrl: '' });
    setTagsInput('');
  };

  const handleStartEditProject = (project: ProjectItem) => {
    setEditingId(project.id);
    setProjectForm(project);
    setTagsInput(project.tags.join(', '));
  };

  const handleSaveProjectEdit = (id: string) => {
    const tagsArray = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const nextList = projects.map(proj => {
      if (proj.id === id) {
        return {
          ...proj,
          title: projectForm.title?.trim() || proj.title,
          category: projectForm.category || proj.category,
          description: projectForm.description || proj.description,
          tags: tagsArray.length > 0 ? tagsArray : proj.tags,
          image: projectForm.image || proj.image,
          liveUrl: projectForm.liveUrl || undefined,
          githubUrl: projectForm.githubUrl || undefined
        };
      }
      return proj;
    });

    onUpdateProjects(nextList);
    setEditingId(null);
    setProjectForm({ title: '', category: '', description: '', tags: [], image: 'business_mockup', liveUrl: '', githubUrl: '' });
    setTagsInput('');
  };

  const handleDeleteProject = (id: string) => {
    const filtered = projects.filter(proj => proj.id !== id);
    onUpdateProjects(filtered);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-150 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-hidden">
      
      {/* Outer border container */}
      <div className="relative w-full max-w-5xl h-[90vh] bg-slate-950 border border-white/10 rounded-3xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(37,99,235,0.15)]">
        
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
                <span className="block mt-1.5 font-mono text-blue-400 text-xs">Default Passcode: <strong className="underline selection:bg-blue-600/50">admin123</strong></span>
              </p>
            </div>

            <form onSubmit={handleLogin} className="w-full space-y-4">
              <div className="relative">
                <input 
                  type="password"
                  placeholder="Insert authorization passcode"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white text-center font-mono placeholder:text-slate-600 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  autoFocus
                />
              </div>

              {authError && (
                <div className="flex items-center gap-2 px-3.5 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs justify-center">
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
                onClick={() => { setActiveSubTab('skills'); setEditingIndex(null); }}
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
                onClick={() => { setActiveSubTab('services'); setEditingId(null); }}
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
                onClick={() => { setActiveSubTab('projects'); setEditingId(null); }}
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
                onClick={() => { setActiveSubTab('profile'); }}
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
                  onClick={() => setIsAuthenticated(false)}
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
                <div className="space-y-8 animate-fadeIn text-left">
                  {/* Dynamic Action bar / Add panel */}
                  <div className="glass-panel p-5 bg-white/5 space-y-4">
                    <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                      <Plus className="w-4 h-4 text-blue-400" />
                      Add a New Skill Card
                    </h3>
                    
                    <form onSubmit={handleAddSkill} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                      <div className="sm:col-span-4 space-y-1.5">
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Skill Title</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Next.js, Node.js"
                          value={skillForm.name}
                          onChange={(e) => setSkillForm({...skillForm, name: e.target.value})}
                          className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="sm:col-span-3 space-y-1.5">
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Progress Percentage ({skillForm.level}%)</label>
                        <input 
                          type="range"
                          min="1"
                          max="100"
                          value={skillForm.level}
                          onChange={(e) => setSkillForm({...skillForm, level: Number(e.target.value)})}
                          className="w-full h-1.5 bg-black/60 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                      </div>

                      <div className="sm:col-span-3 space-y-1.5">
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Category Group</label>
                        <select
                          value={skillForm.category}
                          onChange={(e) => setSkillForm({...skillForm, category: e.target.value as any})}
                          className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                        >
                          <option value="backend">Backend Specialist</option>
                          <option value="frontend">Frontend Specialist</option>
                          <option value="database">Database & Systems</option>
                          <option value="other">Other Operations</option>
                          <option value="insurance">SBI Life Protection</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider font-display flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <Plus className="w-3.5 h-3.5" /> Insert
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* List collection */}
                  <div className="space-y-3">
                    <h4 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest">Currently Registered Skills ({skills.length})</h4>
                    
                    <div className="grid gap-2">
                      {skills.map((skill, index) => {
                        const isEditing = editingIndex === index;
                        return (
                          <div 
                            key={index} 
                            className="p-3 bg-white/5 scroll-light-border border border-white/5 rounded-xl hover:border-white/10 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                          >
                            {isEditing ? (
                              <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-2.5 w-full">
                                <input 
                                  type="text" 
                                  value={skillForm.name} 
                                  onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                                  className="sm:col-span-5 px-2 py-1 bg-black/50 border border-white/10 rounded text-xs text-white"
                                />
                                <input 
                                  type="number" 
                                  min="1" 
                                  max="100"
                                  value={skillForm.level} 
                                  onChange={(e) => setSkillForm({ ...skillForm, level: Number(e.target.value) })}
                                  className="sm:col-span-2 px-2 py-1 bg-black/50 border border-white/10 rounded text-xs text-white text-center font-mono"
                                />
                                <select 
                                  value={skillForm.category} 
                                  onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value as any })}
                                  className="sm:col-span-3 px-2 py-1 bg-black/50 border border-white/10 rounded text-xs text-white"
                                >
                                  <option value="backend">Backend</option>
                                  <option value="frontend">Frontend</option>
                                  <option value="database">Database</option>
                                  <option value="other">Other</option>
                                  <option value="insurance">Insurance</option>
                                </select>
                                <div className="sm:col-span-2 flex gap-1 justify-end">
                                  <button 
                                    onClick={() => handleUpdateSkill(index, skillForm as Skill)}
                                    className="p-1 px-2 rounded bg-green-500/20 text-green-400 border border-green-500/25 hover:bg-green-500 hover:text-white transition-colors cursor-pointer text-[10px] font-bold uppercase"
                                  >
                                    Accept
                                  </button>
                                  <button 
                                    onClick={() => setEditingIndex(null)}
                                    className="p-1 px-2 rounded bg-white/5 text-slate-400 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer text-[10px] font-bold uppercase"
                                  >
                                    Exit
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="flex items-center gap-3">
                                  <div className="px-2 py-0.5 rounded text-[8px] font-mono uppercase bg-slate-900 border border-white/5 text-slate-400 font-bold">
                                    {skill.category}
                                  </div>
                                  <span className="font-display font-medium text-xs sm:text-sm text-slate-200">{skill.name}</span>
                                </div>
                                
                                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                                  <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/10">{skill.level}%</span>
                                  <div className="flex gap-1.5">
                                    <button
                                      onClick={() => {
                                        setEditingIndex(index);
                                        setSkillForm(skill);
                                      }}
                                      className="p-1.5 rounded bg-white/5 text-slate-400 hover:text-white hover:bg-white/15 transition-all cursor-pointer"
                                      title="Edit skill item"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteSkill(index)}
                                      className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all cursor-pointer"
                                      title="Delete skill item"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* SERVICES WORKSPACE */}
              {activeSubTab === 'services' && (
                <div className="space-y-8 animate-fadeIn text-left">
                  {/* Dynamic Add service panel */}
                  <div className="glass-panel p-5 bg-white/5 space-y-4">
                    <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                      <Plus className="w-4 h-4 text-blue-400" />
                      Add a New Service Card
                    </h3>
                    
                    <form onSubmit={handleAddService} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Service Title</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Multi-vendor Marketplace Engineering"
                            value={serviceForm.title}
                            onChange={(e) => setServiceForm({...serviceForm, title: e.target.value})}
                            className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1.5">
                            <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Icon Type</label>
                            <select
                              value={serviceForm.icon}
                              onChange={(e) => setServiceForm({...serviceForm, icon: e.target.value as any})}
                              className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                            >
                              {availableIcons.map(ic => (
                                <option key={ic} value={ic}>{ic}</option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Category Group</label>
                            <select
                              value={serviceForm.category}
                              onChange={(e) => setServiceForm({...serviceForm, category: e.target.value as any})}
                              className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                            >
                              <option value="tech">Software Development</option>
                              <option value="insurance">Insurance Advisors (Financial)</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Short Core Description (1-2 sentences)</label>
                        <textarea 
                          rows={2}
                          placeholder="Provide a succinct details description of output metrics..."
                          value={serviceForm.description}
                          onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
                          className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Bullet Benefit Highlights (Comma separated list)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Secured transactions, Automated ledger routing, Live API logs"
                          value={benefitInput}
                          onChange={(e) => setBenefitInput(e.target.value)}
                          className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                        />
                        <span className="text-[9px] font-mono text-slate-500">Provide bullet statements separated by commas to render properly.</span>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider font-display flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <Plus className="w-3.5 h-3.5" /> Create Service
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* List collection */}
                  <div className="space-y-3">
                    <h4 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest">Active Services List ({services.length})</h4>
                    
                    <div className="grid gap-3">
                      {services.map((service) => {
                        const isEditing = editingId === service.id;
                        return (
                          <div 
                            key={service.id} 
                            className="p-4 bg-white/5 scroll-light-border border border-white/5 rounded-xl hover:border-white/10 transition-all flex flex-col space-y-3 text-left"
                          >
                            {isEditing ? (
                              <div className="space-y-3 w-full">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <input 
                                    type="text" 
                                    value={serviceForm.title} 
                                    onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                                    className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                    placeholder="Title"
                                  />
                                  <div className="grid grid-cols-2 gap-2">
                                    <select 
                                      value={serviceForm.icon} 
                                      onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value as any })}
                                      className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                    >
                                      {availableIcons.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                                    </select>
                                    <select 
                                      value={serviceForm.category} 
                                      onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value as any })}
                                      className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                    >
                                      <option value="tech">Software</option>
                                      <option value="insurance">Insurance</option>
                                    </select>
                                  </div>
                                </div>
                                <textarea
                                  value={serviceForm.description}
                                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                                  className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                  placeholder="Description text"
                                  rows={2}
                                />
                                <input
                                  type="text"
                                  value={benefitInput}
                                  onChange={(e) => setBenefitInput(e.target.value)}
                                  className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                  placeholder="Benefits (comma-separated format)"
                                />
                                <div className="flex gap-2 justify-end pt-1">
                                  <button 
                                    onClick={() => handleSaveServiceEdit(service.id)}
                                    className="px-3 py-1.5 rounded bg-green-500/20 text-green-400 border border-green-500/25 hover:bg-green-500 hover:text-white transition-colors cursor-pointer text-[10px] font-bold uppercase"
                                  >
                                    Save Edits
                                  </button>
                                  <button 
                                    onClick={() => setEditingId(null)}
                                    className="px-3 py-1.5 rounded bg-white/5 text-slate-400 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer text-[10px] font-bold uppercase"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="flex items-start justify-between w-full">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="text-sm font-display font-bold text-white uppercase">{service.title}</span>
                                      <span className="text-[8px] font-mono uppercase bg-slate-900 border border-white/5 text-slate-400 px-1.5 py-0.2 rounded font-bold">{service.category}</span>
                                    </div>
                                    <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">{service.description}</p>
                                  </div>
                                  <div className="flex gap-1 shrink-0">
                                    <button
                                      onClick={() => handleStartEditService(service)}
                                      className="p-1.5 rounded bg-white/5 text-slate-400 hover:text-white hover:bg-white/15 transition-all cursor-pointer"
                                      title="Edit service details"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteService(service.id)}
                                      className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all cursor-pointer"
                                      title="Delete service card"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                                
                                {service.benefits && service.benefits.length > 0 && (
                                  <div className="flex flex-wrap gap-1 border-t border-white/5 pt-2">
                                    {service.benefits.map((b, bIdx) => (
                                      <span key={bIdx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/45 border border-white/5 text-slate-400 font-medium">✔️ {b}</span>
                                    ))}
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* PROJECTS WORKSPACE */}
              {activeSubTab === 'projects' && (
                <div className="space-y-8 animate-fadeIn text-left">
                  {/* Dynamic Add project panel */}
                  <div className="glass-panel p-5 bg-white/5 space-y-4">
                    <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                      <Plus className="w-4 h-4 text-blue-400" />
                      Add a New Projects Portfolio Card
                    </h3>
                    
                    <form onSubmit={handleAddProject} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Project Title</label>
                          <input 
                            type="text" 
                            placeholder="e.g. CareSync Doctor Appointment Suite"
                            value={projectForm.title}
                            onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                            className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Category Line (Languages / Frameworks used)</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Laravel, React.js, Tailwind, MySQL"
                            value={projectForm.category}
                            onChange={(e) => setProjectForm({...projectForm, category: e.target.value})}
                            className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Mockup/Visual template mockup id</label>
                          <select
                            value={projectForm.image}
                            onChange={(e) => setProjectForm({...projectForm, image: e.target.value})}
                            className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                          >
                            {projectMockupTypes.map(m => (
                              <option key={m} value={m}>{m}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Demo / Live URL (Optional)</label>
                          <input 
                            type="text" 
                            placeholder="e.g. https://caresync.example.com"
                            value={projectForm.liveUrl}
                            onChange={(e) => setProjectForm({...projectForm, liveUrl: e.target.value})}
                            className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">GitHub Repository (Optional)</label>
                          <input 
                            type="text" 
                            placeholder="e.g. https://github.com/rajeev/caresync"
                            value={projectForm.githubUrl}
                            onChange={(e) => setProjectForm({...projectForm, githubUrl: e.target.value})}
                            className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Full Project Description Details</label>
                        <textarea 
                          rows={3}
                          placeholder="Provide deep description of design and core benefits engineered..."
                          value={projectForm.description}
                          onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
                          className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold font-extrabold text-blue-400">Search Tags (Comma separated list)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Laravel, React.js, Tailwind, REST APIs"
                          value={tagsInput}
                          onChange={(e) => setTagsInput(e.target.value)}
                          className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider font-display flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                        >
                          <Plus className="w-3.5 h-3.5" /> Core insert project
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* List collection */}
                  <div className="space-y-3">
                    <h4 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest">Registered Portfolio Projects ({projects.length})</h4>
                    
                    <div className="grid gap-4">
                      {projects.map((project) => {
                        const isEditing = editingId === project.id;
                        return (
                          <div 
                            key={project.id} 
                            className="p-4 bg-white/5 scroll-light-border border border-white/5 rounded-xl hover:border-white/10 transition-all flex flex-col space-y-3 text-left"
                          >
                            {isEditing ? (
                              <div className="space-y-3 w-full">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <input 
                                    type="text" 
                                    value={projectForm.title} 
                                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                                    className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                    placeholder="Project Title"
                                  />
                                  <input 
                                    type="text" 
                                    value={projectForm.category} 
                                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                                    className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                    placeholder="Category line (e.g. Laravel, React)"
                                  />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  <select 
                                    value={projectForm.image} 
                                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                                    className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                  >
                                    {projectMockupTypes.map(m => <option key={m} value={m}>{m}</option>)}
                                  </select>
                                  <input 
                                    type="text" 
                                    value={projectForm.liveUrl} 
                                    onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                                    className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                    placeholder="Demo / Live URL (Optional)"
                                  />
                                  <input 
                                    type="text" 
                                    value={projectForm.githubUrl} 
                                    onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                                    className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                    placeholder="GitHub URL (Optional)"
                                  />
                                </div>
                                <textarea
                                  value={projectForm.description}
                                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                                  className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                  placeholder="Full description details"
                                  rows={3}
                                />
                                <input
                                  type="text"
                                  value={tagsInput}
                                  onChange={(e) => setTagsInput(e.target.value)}
                                  className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                                  placeholder="Tags (comma-separated format)"
                                />
                                <div className="flex gap-2 justify-end pt-1">
                                  <button 
                                    onClick={() => handleSaveProjectEdit(project.id)}
                                    className="px-3 py-1.5 rounded bg-green-500/20 text-green-400 border border-green-500/25 hover:bg-green-500 hover:text-white transition-colors cursor-pointer text-[10px] font-bold uppercase"
                                  >
                                    Save Edits
                                  </button>
                                  <button 
                                    onClick={() => setEditingId(null)}
                                    className="px-3 py-1.5 rounded bg-white/5 text-slate-400 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer text-[10px] font-bold uppercase"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="flex items-start justify-between w-full">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="text-sm font-display font-bold text-white uppercase">{project.title}</span>
                                      <span className="text-[8px] font-mono uppercase bg-slate-900 border border-white/5 text-blue-400 px-1.5 py-0.2 rounded font-bold">{project.category}</span>
                                    </div>
                                    <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">{project.description}</p>
                                  </div>
                                  <div className="flex gap-1 shrink-0">
                                    <button
                                      onClick={() => handleStartEditProject(project)}
                                      className="p-1.5 rounded bg-white/5 text-slate-400 hover:text-white hover:bg-white/15 transition-all cursor-pointer"
                                      title="Edit project details"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteProject(project.id)}
                                      className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all cursor-pointer"
                                      title="Delete project card"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-1 border-t border-white/5 pt-2">
                                  {project.tags.map((t, tIdx) => (
                                    <span key={tIdx} className="text-[9px] font-mono px-2 py-0.5 rounded bg-black/45 border border-white/5 text-slate-500 font-bold">#{t}</span>
                                  ))}
                                  {project.image && (
                                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-indigo-950/20 border border-indigo-500/10 text-indigo-400 font-bold ml-auto">Mockup Template: {project.image}</span>
                                  )}
                                </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* HOME BRANDING / IMAGE WORKSPACE */}
              {activeSubTab === 'profile' && (
                <div className="space-y-8 animate-fadeIn text-left">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Settings Form Column */}
                    <div className="lg:col-span-7 space-y-6">
                      
                      {/* Form Details Header */}
                      <div className="space-y-1">
                        <h3 className="font-display font-black text-lg text-white uppercase tracking-tight">
                          Home Avatar Profile Brand Setting
                        </h3>
                        <p className="text-slate-400 text-xs sm:text-sm">
                          Configure the central portrait shown in the interactive hero card on the home section.
                        </p>
                      </div>

                      {/* Input Option 1: File Upload (Highly recommended) */}
                      <div className="glass-panel p-5 bg-white/5 border border-white/10 rounded-2xl space-y-4">
                        <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest font-bold block">
                          Option 1: Upload Image File (Instant Direct Base64 Coding)
                        </span>
                        
                        <div className="flex items-center gap-4">
                          <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-white/15 hover:border-blue-500/50 rounded-xl p-6 bg-slate-950/40 cursor-pointer transition-all">
                            <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 mb-2">
                              <ImageIcon className="w-5 h-5" />
                            </span>
                            <span className="text-xs font-semibold text-slate-200">Choose Image or drop file here</span>
                            <span className="text-[10px] font-mono text-slate-500 mt-1">Accepts PNG, JPG, WebP under 2.5MB</span>
                            <input 
                              type="file" 
                              accept="image/*"
                              className="hidden" 
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  if (file.size > 2.5 * 1024 * 1024) {
                                    alert("Image is too large. Keep it under 2.5MB to stay within safe LocalStorage limits.");
                                    return;
                                  }
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    if (typeof reader.result === 'string') {
                                      onUpdateProfileImage(reader.result);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      {/* Input Option 2: Image URL input */}
                      <div className="glass-panel p-5 bg-white/5 border border-white/10 rounded-2xl space-y-4">
                        <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest font-bold block">
                          Option 2: Use Public Image Address / CDN URL
                        </span>
                        
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              placeholder="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=300&h=300"
                              value={profileImage.startsWith('data:') ? '' : profileImage}
                              onChange={(e) => onUpdateProfileImage(e.target.value)}
                              className="flex-1 px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500 placeholder:text-slate-600 font-mono"
                            />
                            {profileImage && !profileImage.startsWith('data:') && (
                              <button 
                                onClick={() => onUpdateProfileImage('')}
                                className="px-3 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400 hover:bg-pink-500 hover:text-white transition-colors cursor-pointer text-[10px] font-bold uppercase"
                              >
                                Clear
                              </button>
                            )}
                          </div>
                          <span className="block text-[9px] font-mono text-slate-500">Provide any absolute HTTPS link containing web images. Unsplash crop URLs work exceptionally.</span>
                        </div>
                      </div>

                      {/* Preset Options curated portrait designs */}
                      <div className="glass-panel p-5 bg-white/5 border border-white/10 rounded-2xl space-y-4">
                        <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest font-bold block">
                          Option 3: Quick Preset Professional Face Layouts
                        </span>
                        
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { name: 'Developer Suit', url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300' },
                            { name: 'Modern Tech Portrait', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300' },
                            { name: 'Creative Designer', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300' },
                            { name: 'Neon Cyberspace Glow', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300&h=300' },
                          ].map((avatar) => (
                            <button
                              key={avatar.name}
                              type="button"
                              onClick={() => onUpdateProfileImage(avatar.url)}
                              className={`p-2.5 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                                profileImage === avatar.url 
                                  ? 'bg-blue-500/10 border-blue-500/30 text-white' 
                                  : 'bg-black/20 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                              }`}
                            >
                              <img 
                                src={avatar.url} 
                                alt={avatar.name} 
                                className="w-8 h-8 rounded-lg object-cover shrink-0" 
                                referrerPolicy="no-referrer"
                              />
                              <span className="text-[10px] font-bold uppercase tracking-wider block truncate">{avatar.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Reset defaults component actions */}
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onUpdateProfileImage('')}
                          className="flex-1 py-3 px-4 rounded-xl bg-orange-600/10 border border-orange-500/20 hover:bg-orange-500 hover:text-white text-orange-400 text-xs font-display font-medium uppercase tracking-wider text-center transition-all cursor-pointer"
                        >
                          Reset to Monogram initials (RK)
                        </button>
                      </div>

                    </div>

                    {/* Preview Verification Column */}
                    <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-950/40 rounded-3xl border border-white/5 space-y-4">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                        Interactive Live Preview
                      </span>

                      {/* Simulated Avatar View block */}
                      <div className="w-48 h-48 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-400 p-0.5 shadow-2xl relative overflow-hidden flex items-center justify-center">
                        <div className="w-full h-full rounded-3xl bg-[#05070A] p-4 flex items-center justify-center relative overflow-hidden">
                          {profileImage ? (
                            <img 
                              src={profileImage} 
                              alt="Profile live preview asset" 
                              className="w-full h-full rounded-2xl object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <span className="text-5xl font-display font-black bg-gradient-to-tr from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
                              RK
                            </span>
                          )}
                        </div>
                        
                        <div className="absolute top-2 left-2 bg-orange-500 text-white p-1 rounded-md shadow-md">
                          <span className="text-[8px] font-bold px-1.5 uppercase tracking-tight">Active</span>
                        </div>
                      </div>

                      <div className="text-center space-y-1">
                        <h4 className="font-display font-bold text-sm text-white">Rajeev Chandra K</h4>
                        <p className="font-mono text-[9px] text-blue-400 uppercase tracking-widest">Live Dynamic Image State</p>
                      </div>

                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[9px] font-bold uppercase">
                        <Check className="w-3.5 h-3.5" /> Checked Sync Enabled
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
