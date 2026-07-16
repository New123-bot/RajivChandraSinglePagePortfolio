import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { ProjectItem } from '../types';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';

import { db } from '../firebase';

interface ProjectsTabProps {
  projects: ProjectItem[];
  onUpdateProjects: (newProjects: ProjectItem[]) => void;
}

export default function ProjectsTab({ projects, onUpdateProjects }: ProjectsTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState<Partial<ProjectItem>>({
    title: '',
    category: '',
    description: '',
    tags: [],
    image: 'business-mockup',
    liveUrl: '',
    githubUrl: ''
  });
  const [tagsInput, setTagsInput] = useState('');

  const projectMockupTypes = ['real-estate-web', 'job-portal', 'doctor-appointment', 'ecommerce-web', 'erp-app', 'business-mockup'];

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (!projectForm.title?.trim()) return;
  
    try {
      const tagsArray = tagsInput
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);
  
      const newProject = {
        title: projectForm.title.trim(),
        category: projectForm.category || 'React.js, Tailwind',
        description: projectForm.description || '',
        tags: tagsArray.length > 0 ? tagsArray : ['React', 'Web App'],
        image: projectForm.image || 'business-mockup',
        liveUrl: projectForm.liveUrl || '',
        githubUrl: projectForm.githubUrl || ''
      };
  
      // ADD TO FIRESTORE
      const docRef = await addDoc(
        collection(db, 'projects'),
        newProject
      );
  
      // UPDATE UI
      onUpdateProjects([
        ...projects,
        {
          id: docRef.id,
          ...newProject
        }
      ]);
  
      // RESET FORM
      setProjectForm({
        title: '',
        category: '',
        description: '',
        tags: [],
        image: 'business-mockup',
        liveUrl: '',
        githubUrl: ''
      });
  
      setTagsInput('');
  
    } catch (error) {
      console.error('Error adding project:', error);
    }
  };

  const handleStartEditProject = (project: ProjectItem) => {
    setEditingId(project.id);
    setProjectForm(project);
    setTagsInput(project.tags.join(', '));
  };

  const handleSaveProjectEdit = async (id: string) => {
    try {
      const tagsArray = tagsInput
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);
  
      const updatedProject = {
        title: projectForm.title?.trim() || '',
        category: projectForm.category || '',
        description: projectForm.description || '',
        tags: tagsArray,
        image: projectForm.image || 'business-mockup',
        liveUrl: projectForm.liveUrl || '',
        githubUrl: projectForm.githubUrl || ''
      };
  
      // FIRESTORE UPDATE
      const projectRef = doc(db, 'projects', id);
  
      await updateDoc(projectRef, updatedProject);
  
      // UPDATE UI
      const nextList = projects.map(project =>
        project.id === id
          ? {
              id,
              ...updatedProject
            }
          : project
      );
  
      onUpdateProjects(nextList);
  
      setEditingId(null);
  
      setProjectForm({
        title: '',
        category: '',
        description: '',
        tags: [],
        image: 'business-mockup',
        liveUrl: '',
        githubUrl: ''
      });
  
      setTagsInput('');
  
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  const handleDeleteProject = async (id: string) => {
    try {
      // DELETE FROM FIRESTORE
      await deleteDoc(doc(db, 'projects', id));
  
      // UPDATE UI
      const filtered = projects.filter(
        project => project.id !== id
      );
  
      onUpdateProjects(filtered);
  
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left">
      {/* Dynamic Add project panel */}
      <div className="glass-panel p-5 bg-white/5 space-y-4 rounded-2xl border border-white/5">
        <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-400" />
          Add a New Projects Portfolio Card
        </h3>
        
        <form onSubmit={handleAddProject} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 flex flex-col">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Project Title</label>
              <input 
                type="text" 
                placeholder="e.g. CareSync Doctor Appointment Suite"
                value={projectForm.title || ''}
                onChange={(e) => setProjectForm({...projectForm, title: e.target.value})}
                className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Category Line (Languages / Frameworks used)</label>
              <input 
                type="text" 
                placeholder="e.g. Laravel, React.js, Tailwind, MySQL"
                value={projectForm.category || ''}
                onChange={(e) => setProjectForm({...projectForm, category: e.target.value})}
                className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5 flex flex-col">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Mockup/Visual template mockup id</label>
              <select
                value={projectForm.image || 'business-mockup'}
                onChange={(e) => setProjectForm({...projectForm, image: e.target.value})}
                className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              >
                {projectMockupTypes.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Demo / Live URL (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. https://caresync.example.com"
                value={projectForm.liveUrl || ''}
                onChange={(e) => setProjectForm({...projectForm, liveUrl: e.target.value})}
                className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">GitHub Repository (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. https://github.com/rajeev/caresync"
                value={projectForm.githubUrl || ''}
                onChange={(e) => setProjectForm({...projectForm, githubUrl: e.target.value})}
                className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5 flex flex-col">
            <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Full Project Description Details</label>
            <textarea 
              rows={3}
              placeholder="Provide deep description of design and core benefits engineered..."
              value={projectForm.description || ''}
              onChange={(e) => setProjectForm({...projectForm, description: e.target.value})}
              className="w-full px-3 py-2 bg-black/44 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1.5 flex flex-col">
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
                        value={projectForm.title || ''} 
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                        placeholder="Project Title"
                      />
                      <input 
                        type="text" 
                        value={projectForm.category || ''} 
                        onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                        className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                        placeholder="Category line (e.g. Laravel, React)"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <select 
                        value={projectForm.image || 'business-mockup'} 
                        onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                        className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                      >
                        {projectMockupTypes.map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                      <input 
                        type="text" 
                        value={projectForm.liveUrl || ''} 
                        onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })}
                        className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                        placeholder="Demo / Live URL (Optional)"
                      />
                      <input 
                        type="text" 
                        value={projectForm.githubUrl || ''} 
                        onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                        className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                        placeholder="GitHub URL (Optional)"
                      />
                    </div>
                    <textarea
                      value={projectForm.description || ''}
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
                        onClick={() => {
                          setEditingId(null);
                          setProjectForm({ title: '', category: '', description: '', tags: [], image: 'business-mockup', liveUrl: '', githubUrl: '' });
                          setTagsInput('');
                        }}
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
  );
}
