import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Download, Play, BookOpen, Share2, Layers } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Solution } from '../services/geminiService';
import { cn } from '../lib/utils';

interface SolutionViewerProps {
  solution: Solution;
  onClose: () => void;
}

export const SolutionViewer: React.FC<SolutionViewerProps> = ({ solution, onClose }) => {
  const [viewMode, setViewMode] = useState<'explanation' | 'slides' | 'steps'>('explanation');
  const [activeSlide, setActiveSlide] = useState(0);

  const renderSlides = () => (
    <div className="relative group">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="aspect-[16/10] w-full border-2 border-black bg-brand p-10 text-white flex flex-col justify-center relative overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <div className="relative z-10">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-black mb-6 block italic">SLIDE {activeSlide + 1} // {solution.presentation.length}</span>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-[0.9] tracking-tighter uppercase">
              {solution.presentation[activeSlide].title}
            </h2>
            <ul className="space-y-4">
              {solution.presentation[activeSlide].content.map((point, i) => (
                <motion.li 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="flex items-start gap-4 text-xl font-bold tracking-tight lowercase first-letter:uppercase"
                >
                  <div className="mt-2.5 h-2 w-2 border border-white bg-white shrink-0 rotate-45" />
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div className="mt-12 text-xs font-black uppercase tracking-widest text-white/50 border-t border-white/20 pt-4">
            TIP: {solution.presentation[activeSlide].visualSuggestion}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-y-0 -left-6 -right-6 flex items-center justify-between pointer-events-none px-4">
        <button
          onClick={() => setActiveSlide(prev => Math.max(0, prev - 1))}
          disabled={activeSlide === 0}
          className="h-14 w-14 bg-white border-2 border-black flex items-center justify-center pointer-events-auto disabled:opacity-0 hover:bg-brand-yellow transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1"
          id="prev-slide-btn"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
        <button
          onClick={() => setActiveSlide(prev => Math.min(solution.presentation.length - 1, prev + 1))}
          disabled={activeSlide === solution.presentation.length - 1}
          className="h-14 w-14 bg-white border-2 border-black flex items-center justify-center pointer-events-auto disabled:opacity-0 hover:bg-brand-yellow transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1"
          id="next-slide-btn"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto p-10">
      <div className="mb-12 flex items-end justify-between border-b-2 border-black pb-8">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand mb-4 block">
            CORE SUBJECT: {solution.subject}
          </span>
          <h1 className="text-[60px] font-black tracking-tighter uppercase leading-none">Deep <span className="text-brand">Solution.</span></h1>
        </div>
        <div className="flex gap-4">
          <button className="brutalist-button bg-white hover:bg-brand-yellow" id="share-btn">
            <Share2 className="h-5 w-5" />
          </button>
          <button className="brutalist-button bg-white hover:bg-brand-green hover:text-white" id="download-btn">
            <Download className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mb-12 flex flex-wrap gap-4">
        {[
          { id: 'explanation', icon: BookOpen, label: '01. Text Explainer' },
          { id: 'slides', icon: Layers, label: '02. Visual Deck' },
          { id: 'steps', icon: Play, label: '03. Step/Video Guide' },
        ].map((v) => (
          <button
            key={v.id}
            onClick={() => setViewMode(v.id as any)}
            className={cn(
              "brutalist-button flex items-center gap-3",
              viewMode === v.id ? "bg-black text-white" : "bg-white text-black hover:bg-brand-yellow"
            )}
            id={`${v.id}-view-btn`}
          >
            <v.icon className="h-4 w-4" />
            {v.label}
          </button>
        ))}
      </div>

      <main className="brutalist-card p-12 mb-12">
        <AnimatePresence mode="wait">
          {viewMode === 'explanation' && (
            <motion.div
              key="exp"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="prose prose-slate prose-xl max-w-none font-bold tracking-tight lowercase first-letter:uppercase"
            >
              <ReactMarkdown>{solution.explanation}</ReactMarkdown>
            </motion.div>
          )}

          {viewMode === 'slides' && (
            <motion.div
              key="slides"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              {renderSlides()}
              <div className="mt-12 flex justify-center gap-3">
                {solution.presentation.map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => setActiveSlide(i)}
                    className={cn(
                      "h-3 border-2 border-black transition-all",
                      activeSlide === i ? "w-12 bg-black" : "w-3 bg-white"
                    )}
                    id={`slide-dot-${i}`}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {viewMode === 'steps' && (
            <motion.div
              key="steps"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              <div className="bg-white border-2 border-dashed border-black p-8 italic font-bold text-lg mb-10">
                <p>
                  "No rush. Let's tackle this piece by piece. Start with the basics and climb the logic ladder."
                </p>
              </div>
              {solution.steps.map((step, i) => (
                <div key={i} className="flex gap-10 group">
                  <div className="flex flex-col items-center">
                    <div className="h-14 w-14 border-4 border-black bg-brand-yellow flex items-center justify-center font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none transition-all">
                      {i + 1}
                    </div>
                    {i < solution.steps.length - 1 && (
                      <div className="w-1 flex-1 bg-black/10 my-4" />
                    )}
                  </div>
                  <div className="pb-10 pt-2">
                    <p className="text-3xl font-black tracking-tighter leading-[0.9] uppercase group-hover:text-brand transition-colors">{step}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <div className="p-12 bg-white border-4 border-black flex flex-col md:flex-row items-center justify-between gap-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] mb-20">
        <div className="text-center md:text-left flex-1">
          <p className="text-[10px] font-black tracking-[0.3em] text-brand uppercase mb-4">Follow-up Session</p>
          <h3 className="text-4xl font-black mb-4 tracking-tighter uppercase leading-none">Need more <span className="text-brand">Clarity?</span></h3>
          <p className="text-xl font-bold tracking-tight opacity-60 italic">Your dedicated AI Tutor is standing by for real-time discussion.</p>
        </div>
        <button 
          className="brutalist-button py-6 px-12 text-xl bg-brand text-white hover:bg-black"
          id="talk-to-tutor-btn"
        >
          Talk to Tutor
        </button>
      </div>
    </div>
  );
};
