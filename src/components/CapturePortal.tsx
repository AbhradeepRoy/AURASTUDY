import React, { useState, useRef } from 'react';
import { Camera, Type, Mic, X, Upload, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface CapturePortalProps {
  isOpen: boolean;
  onClose: () => void;
  onSolve: (query: string, image?: string) => void;
}

export const CapturePortal: React.FC<CapturePortalProps> = ({ isOpen, onClose, onSolve }) => {
  const [mode, setMode] = useState<'text' | 'image' | 'voice'>('text');
  const [inputText, setInputText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (inputText || imagePreview) {
      onSolve(inputText, imagePreview || undefined);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg overflow-hidden border-4 border-black bg-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="flex items-center justify-between border-b-2 border-black p-8 bg-brand-yellow">
              <h3 className="text-2xl font-black uppercase tracking-tighter">Share your doubt</h3>
              <button 
                onClick={onClose}
                className="p-2 border-2 border-black bg-white hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5"
                id="close-portal-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-8">
              <div className="mb-8 flex gap-4">
                {[
                  { id: 'text', icon: Type, label: '01. TEXT' },
                  { id: 'image', icon: Camera, label: '02. PHOTO' },
                  { id: 'voice', icon: Mic, label: '03. VOICE' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id as any)}
                    className={cn(
                      "flex flex-1 flex-col items-center gap-3 p-6 border-2 border-black transition-all",
                      mode === m.id 
                        ? "bg-brand text-white shadow-none translate-x-0.5 translate-y-0.5" 
                        : "bg-white hover:bg-slate-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5"
                    )}
                    id={`${m.id}-mode-btn`}
                  >
                    <m.icon className="h-6 w-6" />
                    <span className="text-[10px] font-black tracking-widest">{m.label}</span>
                  </button>
                ))}
              </div>

              {mode === 'text' && (
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your question... (e.g. Solve for x: 2x + 5 = 15)"
                  className="w-full min-h-[180px] border-2 border-black bg-slate-50 p-6 outline-none focus:bg-white text-lg font-bold tracking-tight lowercase first-letter:uppercase resize-none"
                  id="query-textarea"
                />
              )}

              {mode === 'image' && (
                <div className="space-y-6">
                  {imagePreview ? (
                    <div className="relative group border-2 border-black bg-slate-100 aspect-video overflow-hidden">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                      <button 
                        onClick={() => setImagePreview(null)}
                        className="absolute top-4 right-4 p-2 bg-white border-2 border-black hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5"
                        id="remove-image-btn"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full aspect-video border-2 border-dashed border-black flex flex-col items-center justify-center gap-4 hover:bg-brand-yellow/10 transition-all group"
                      id="upload-trigger-btn"
                    >
                      <div className="p-5 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none transition-all">
                        <Upload className="h-8 w-8 text-brand" />
                      </div>
                      <div className="text-center">
                        <p className="font-black uppercase tracking-tighter text-xl">Upload Capture</p>
                        <p className="text-xs font-bold opacity-40 uppercase tracking-widest mt-1">Pick gallery or take photo</p>
                      </div>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageUpload} 
                        className="hidden" 
                        accept="image/*"
                      />
                    </button>
                  )}
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Add context or specific doubt (optional)..."
                    className="w-full h-24 border-2 border-black bg-slate-50 p-6 outline-none focus:bg-white font-bold tracking-tight lowercase first-letter:uppercase"
                    id="image-context-textarea"
                  />
                </div>
              )}

              {mode === 'voice' && (
                <div className="flex flex-col items-center justify-center py-10 gap-8">
                  <div className="relative">
                    <motion.div 
                      animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute -inset-4 border-4 border-brand-green rounded-full -z-10"
                    />
                    <button className="h-24 w-24 border-4 border-black bg-brand-green text-white flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                      <Mic className="h-10 w-10" />
                    </button>
                  </div>
                  <div className="text-center">
                    <p className="font-black text-3xl uppercase tracking-tighter mb-2">Listening...</p>
                    <p className="text-sm font-bold opacity-40 uppercase tracking-widest">Speak your question naturally</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-8 pt-0">
              <button
                onClick={handleSubmit}
                disabled={!inputText && !imagePreview}
                className="w-full bg-black text-white p-6 font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-brand transition-all disabled:opacity-20 active:translate-y-1 shadow-[4px_4px_0px_0px_rgba(124,58,237,0.3)]"
                id="solve-btn"
              >
                <Sparkles className="h-6 w-6" />
                Find Solution
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
