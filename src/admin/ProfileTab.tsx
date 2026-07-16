import React from 'react';
import { Check, Image as ImageIcon } from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

interface ProfileTabProps {
  profileImage: string;
  onUpdateProfileImage: (image: string) => void;
}

export default function ProfileTab({ profileImage, onUpdateProfileImage }: ProfileTabProps) {
  const uploadToCloudinary = async (file: File) => {
    try {
  
      const formData = new FormData();
  
      formData.append('file', file);
  
      formData.append(
        'upload_preset',
        import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
      );
  
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${
          import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
        }/image/upload`,
        {
          method: 'POST',
          body: formData
        }
      );
  
      const data = await response.json();
  
      return data.secure_url;
  
    } catch (error) {
  
      console.error('Cloudinary upload error:', error);
  
      return null;
    }
  };

  const saveProfileImage = async (imageUrl: string) => {

    try {
  
      await setDoc(
        doc(db, 'profile', 'mainProfile'),
        {
          image: imageUrl
        }
      );
  
      onUpdateProfileImage(imageUrl);
  
    } catch (error) {
  
      console.error('Error saving profile image:', error);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Settings Form Column */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
          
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
                  onChange={async (e) => {

                    const file = e.target.files?.[0];
                  
                    if (file) {
                  
                      if (file.size > 2.5 * 1024 * 1024) {
                  
                        alert("Image is too large.");
                        return;
                      }
                  
                      try {
                  
                        const imageUrl = await uploadToCloudinary(file);
                  
                        if (imageUrl) {
                  
                          await saveProfileImage(imageUrl);
                  
                          alert('Image uploaded successfully!');
                        }
                  
                      } catch (error) {
                  
                        console.error(error);
                  
                        alert('Upload failed');
                      }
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
                  // onChange={(e) => onUpdateProfileImage(e.target.value)}
                  onChange={async (e) => {

                    const imageUrl = e.target.value;
                  
                    onUpdateProfileImage(imageUrl);
                  
                    await saveProfileImage(imageUrl);
                  }}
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
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { name: 'Developer Suit', url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300' },
                { name: 'Modern Tech Portrait', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300' },
                { name: 'Creative Designer', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300' },
                { name: 'Neon Cyberspace Glow', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300&h=300' },
              ].map((avatar) => (
                <button
                  key={avatar.name}
                  type="button"
                  // onClick={() => onUpdateProfileImage(avatar.url)}
                  onClick={async () => {

                    onUpdateProfileImage(avatar.url);
                  
                    await saveProfileImage(avatar.url);
                  }}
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
              // onClick={() => onUpdateProfileImage('')}
              onClick={async () => {

                onUpdateProfileImage('');
              
                await saveProfileImage('');
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-orange-600/10 border border-orange-500/20 hover:bg-orange-500 hover:text-white text-orange-400 text-xs font-display font-medium uppercase tracking-wider text-center transition-all cursor-pointer"
            >
              Reset to Monogram initials (RK)
            </button>
          </div>

        </div>

        {/* Preview Verification Column */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-950/40 rounded-3xl border border-white/5 space-y-4 max-w-sm mx-auto w-full">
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
  );
}
