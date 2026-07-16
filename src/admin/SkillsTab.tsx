import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Skill } from '../types';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';

import { db } from '../firebase';

interface SkillsTabProps {
  skills: Skill[];
  onUpdateSkills: (newSkills: Skill[]) => void;
}

export default function SkillsTab({ skills, onUpdateSkills }: SkillsTabProps) {
  // Input/Editing state
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [skillForm, setSkillForm] = useState<Partial<Skill>>({
    name: '',
    level: 80,
    category: 'backend'
  });

  // Add Skill handler

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (!skillForm.name?.trim()) return;
  
    try {
      const newSkill = {
        name: skillForm.name.trim(),
        level: Number(skillForm.level) || 50,
        category: skillForm.category || 'backend'
      };
  
      // Add to Firestore
      const docRef = await addDoc(collection(db, 'skills'), newSkill);
  
      // Update local state
      onUpdateSkills([
        ...skills,
        {
          id: docRef.id,
          ...newSkill
        }
      ]);
  
      setSkillForm({
        name: '',
        level: 80,
        category: 'backend'
      });
  
    } catch (error) {
      console.error('Error adding skill:', error);
    }
  };

  // Update Skill handler

  const handleUpdateSkill = async (
    skillId: string,
    updatedSkill: Skill
  ) => {
    try {
      const skillRef = doc(db, 'skills', skillId);
  
      await updateDoc(skillRef, {
        name: updatedSkill.name,
        level: updatedSkill.level,
        category: updatedSkill.category
      });
  
      const nextList = skills.map(skill =>
        skill.id === skillId ? updatedSkill : skill
      );
  
      onUpdateSkills(nextList);
  
      setEditingIndex(null);
  
    } catch (error) {
      console.error('Error updating skill:', error);
    }
  };

  // Delete Skill handler

  const handleDeleteSkill = async (skillId: string) => {
    try {
      await deleteDoc(doc(db, 'skills', skillId));
  
      const filtered = skills.filter(
        skill => skill.id !== skillId
      );
  
      onUpdateSkills(filtered);
  
    } catch (error) {
      console.error('Error deleting skill:', error);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left">
      {/* Dynamic Action bar / Add panel */}
      <div className="glass-panel p-5 bg-white/5 space-y-4 rounded-2xl border border-white/5">
        <h3 className="font-display font-medium text-sm text-white uppercase tracking-wider flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-400" />
          Add a New Skill Card
        </h3>
        
        <form onSubmit={handleAddSkill} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-4 space-y-1.5 flex flex-col">
            <label className="block text-[10px] font-mono text-slate-400 select-none uppercase tracking-widest font-bold">Skill Title</label>
            <input 
              type="text" 
              placeholder="e.g. Next.js, Node.js"
              value={skillForm.name || ''}
              onChange={(e) => setSkillForm({...skillForm, name: e.target.value})}
              className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="sm:col-span-3 space-y-1.5 flex flex-col">
            <label className="block text-[10px] font-mono text-slate-400 select-none uppercase tracking-widest font-bold">Progress Percentage ({skillForm.level}%)</label>
            <input 
              type="range"
              min="1"
              max="100"
              value={skillForm.level || 80}
              onChange={(e) => setSkillForm({...skillForm, level: Number(e.target.value)})}
              className="w-full h-1.5 bg-black/60 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div className="sm:col-span-3 space-y-1.5 flex flex-col">
            <label className="block text-[10px] font-mono text-slate-400 select-none uppercase tracking-widest font-bold">Category Group</label>
            <select
              value={skillForm.category || 'backend'}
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
                // key={index} 
                key={skill.id}
                className="p-3 bg-white/5 scroll-light-border border border-white/5 rounded-xl hover:border-white/10 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                {isEditing ? (
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-2.5 w-full">
                    <input 
                      type="text" 
                      value={skillForm.name || ''} 
                      onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                      className="sm:col-span-5 px-2 py-1 bg-black/50 border border-white/10 rounded text-xs text-white"
                    />
                    <input 
                      type="number" 
                      min="1" 
                      max="100"
                      value={skillForm.level || 50} 
                      onChange={(e) => setSkillForm({ ...skillForm, level: Number(e.target.value) })}
                      className="sm:col-span-2 px-2 py-1 bg-black/50 border border-white/10 rounded text-xs text-white text-center font-mono"
                    />
                    <select 
                      value={skillForm.category || 'backend'} 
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
                        // onClick={() => handleUpdateSkill(index, skillForm as Skill)}
                        onClick={() =>
                          handleUpdateSkill(skill.id!, {
                            ...skill,
                            ...skillForm
                          } as Skill)
                        }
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
                          // onClick={() => handleDeleteSkill(index)}
                          onClick={() => handleDeleteSkill(skill.id!)}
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
  );
}
