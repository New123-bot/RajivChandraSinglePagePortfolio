import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { ServiceItem } from '../types';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';

import { db } from '../firebase';


interface ServicesTabProps {
  services: ServiceItem[];
  onUpdateServices: (newServices: ServiceItem[]) => void;
}

export default function ServicesTab({ services, onUpdateServices }: ServicesTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<Partial<ServiceItem>>({
    title: '',
    description: '',
    icon: 'Code',
    category: 'tech',
    benefits: []
  });
  const [benefitInput, setBenefitInput] = useState('');

  // Icon selections for services
  const availableIcons = ['Globe', 'Layers', 'LayoutDashboard', 'Code', 'Cpu', 'HeartHandshake', 'ShieldAlert', 'TrendingUp'];
 
  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (!serviceForm.title?.trim()) return;
  
    try {
      const benefitsArray = benefitInput
        .split(',')
        .map(b => b.trim())
        .filter(b => b.length > 0);
  
      const newService = {
        title: serviceForm.title.trim(),
        description: serviceForm.description || '',
        icon: serviceForm.icon || 'Code',
        category: serviceForm.category || 'tech',
        benefits:
          benefitsArray.length > 0
            ? benefitsArray
            : ['Expert consultant implementation']
      };
  
      // Save to Firestore
      const docRef = await addDoc(
        collection(db, 'services'),
        newService
      );
  
      // Update local state
      onUpdateServices([
        ...services,
        {
          id: docRef.id,
          ...newService
        }
      ]);
  
      // Reset form
      setServiceForm({
        title: '',
        description: '',
        icon: 'Code',
        category: 'tech',
        benefits: []
      });
  
      setBenefitInput('');
  
    } catch (error) {
      console.error('Error adding service:', error);
    }
  };

  const handleStartEditService = (service: ServiceItem) => {
    setEditingId(service.id);
    setServiceForm(service);
    setBenefitInput(service.benefits.join(', '));
  };

  const handleSaveServiceEdit = async (id: string) => {
    try {
      const benefitsArray = benefitInput
        .split(',')
        .map(b => b.trim())
        .filter(b => b.length > 0);
  
      const updatedService = {
        title: serviceForm.title?.trim() || '',
        description: serviceForm.description || '',
        icon: serviceForm.icon || 'Code',
        category: serviceForm.category || 'tech',
        benefits: benefitsArray
      };
  
      // Update Firestore
      const serviceRef = doc(db, 'services', id);
  
      await updateDoc(serviceRef, updatedService);
  
      // Update local state
      const nextList = services.map(service =>
        service.id === id
          ? {
              ...service,
              ...updatedService
            }
          : service
      );
  
      onUpdateServices(nextList);
  
      setEditingId(null);
  
      setServiceForm({
        title: '',
        description: '',
        icon: 'Code',
        category: 'tech',
        benefits: []
      });
  
      setBenefitInput('');
  
    } catch (error) {
      console.error('Error updating service:', error);
    }
  };

  const handleDeleteService = async (id: string) => {
    try {
      // Delete from Firestore
      await deleteDoc(doc(db, 'services', id));
  
      // Update local state
      const filtered = services.filter(
        service => service.id !== id
      );
  
      onUpdateServices(filtered);
  
    } catch (error) {
      console.error('Error deleting service:', error);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left">
      {/* Dynamic Add service panel */}
      <div className="glass-panel p-5 bg-white/5 space-y-4 rounded-2xl border border-white/5">
        <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-400" />
          Add a New Service Card
        </h3>
        
        <form onSubmit={handleAddService} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5 flex flex-col">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Service Title</label>
              <input 
                type="text" 
                placeholder="e.g. Multi-vendor Marketplace Engineering"
                value={serviceForm.title || ''}
                onChange={(e) => setServiceForm({...serviceForm, title: e.target.value})}
                className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5 flex flex-col">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Icon Type</label>
                <select
                  value={serviceForm.icon || 'Code'}
                  onChange={(e) => setServiceForm({...serviceForm, icon: e.target.value as any})}
                  className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  {availableIcons.map(ic => (
                    <option key={ic} value={ic}>{ic}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 flex flex-col">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Category Group</label>
                <select
                  value={serviceForm.category || 'tech'}
                  onChange={(e) => setServiceForm({...serviceForm, category: e.target.value as any})}
                  className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="tech">Software Development</option>
                  <option value="insurance">Insurance Advisors (Financial)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 flex flex-col">
            <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Short Core Description (1-2 sentences)</label>
            <textarea 
              rows={2}
              placeholder="Provide a succinct details description of output metrics..."
              value={serviceForm.description || ''}
              onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
              className="w-full px-3 py-2 bg-black/40 border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-1.5 flex flex-col">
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
                        value={serviceForm.title || ''} 
                        onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                        className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                        placeholder="Title"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <select 
                          value={serviceForm.icon || 'Code'} 
                          onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value as any })}
                          className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                        >
                          {availableIcons.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                        </select>
                        <select 
                          value={serviceForm.category || 'tech'} 
                          onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value as any })}
                          className="px-2.5 py-1.5 bg-black/50 border border-white/10 rounded text-xs text-white"
                        >
                          <option value="tech">Software</option>
                          <option value="insurance">Insurance</option>
                        </select>
                      </div>
                    </div>
                    <textarea
                      value={serviceForm.description || ''}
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
                        onClick={() => {
                          setEditingId(null);
                          setServiceForm({ title: '', description: '', icon: 'Code', category: 'tech', benefits: [] });
                          setBenefitInput('');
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
  );
}
