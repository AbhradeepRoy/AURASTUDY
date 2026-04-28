import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  Camera, 
  Mic, 
  Flame, 
  BookOpen, 
  Award, 
  Users, 
  LayoutDashboard,
  BrainCircuit,
  MessageSquare,
  History,
  Settings,
  ChevronRight,
  TrendingUp,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CapturePortal } from './components/CapturePortal';
import { SolutionViewer } from './components/SolutionViewer';
import { TutorChat, TUTORS, Tutor } from './components/TutorChat';
import { getDoubtSolution, Solution } from './services/geminiService';
import { cn } from './lib/utils';

type View = 'dashboard' | 'tutors' | 'history' | 'solution' | 'chat' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isCaptureOpen, setIsCaptureOpen] = useState(false);
  const [activeSolution, setActiveSolution] = useState<Solution | null>(null);
  const [activeTutor, setActiveTutor] = useState<Tutor | null>(null);
  const [isSolving, setIsSolving] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: 'Abhradeep',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    streak: 7,
    points: 1240,
    level: 'Scholar Lvl 4'
  });
  const [history, setHistory] = useState<{ id: string, title: string, subject: string, date: string, type: string }[]>([
    { id: '1', title: 'Quantum Physics: Wave Mechanics', subject: 'Physics', date: '2h ago', type: 'Video' },
    { id: '2', title: 'Calculus: Integration by Parts', subject: 'Math', date: '5h ago', type: 'Slides' },
    { id: '3', title: 'French Revolution: Core Causes', subject: 'History', date: 'Yesterday', type: 'Explainer' },
  ]);

  const handleSolve = async (query: string, image?: string) => {
    setIsCaptureOpen(false);
    setIsSolving(true);
    try {
      const result = await getDoubtSolution(query, image);
      setActiveSolution(result);
      setCurrentView('solution');
      // Add to history
      setHistory(prev => [{
        id: Math.random().toString(),
        title: query.slice(0, 30) + '...',
        subject: result.subject,
        date: 'Just now',
        type: 'Deep Solution'
      }, ...prev]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSolving(false);
    }
  };

  const SidebarItem = ({ id, icon: Icon, label, active }: any) => (
    <button
      onClick={() => setCurrentView(id)}
      className={cn(
        "w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-4 transition-all",
        active ? "bg-black text-white" : "text-black opacity-40 hover:opacity-100"
      )}
      id={`nav-${id}`}
    >
      <Icon className="h-6 w-6" />
      <span className="hidden lg:block font-black uppercase text-xs tracking-widest">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-bg-main text-text-main overflow-hidden font-sans uppercase">
      {/* Sidebar - Desktop */}
      <aside className="w-20 lg:w-64 bg-white border-r-2 border-black flex flex-col z-40">
        <div className="flex items-center justify-center lg:justify-start gap-3 px-6 py-10">
          <div className="text-2xl font-black italic tracking-tighter">A.</div>
          <h1 className="font-display font-black text-xl hidden lg:block tracking-tighter">AURA</h1>
        </div>

        <nav className="flex-1">
          <SidebarItem id="dashboard" icon={LayoutDashboard} label="Home" active={currentView === 'dashboard'} />
          <SidebarItem id="tutors" icon={Users} label="Tutors" active={currentView === 'tutors' || currentView === 'chat'} />
          <SidebarItem id="history" icon={History} label="Library" active={currentView === 'history'} />
          <SidebarItem id="settings" icon={Settings} label="Settings" active={currentView === 'settings'} />
        </nav>

        <div className="mt-auto p-6 border-t-2 border-black">
          <button 
            onClick={() => setCurrentView('settings')}
            className={cn(
              "w-12 h-12 border-2 border-black overflow-hidden hover:rotate-6 transition-all",
              currentView === 'settings' ? "shadow-[4px_4px_0px_0px_rgba(124,58,237,1)]" : ""
            )}
            id="sidebar-profile-btn"
          >
            <img src={userProfile.avatar} alt="Profile" className="w-full h-full object-cover" />
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-24 border-b-2 border-black flex items-center justify-between px-10 z-30 shrink-0 bg-white">
          <div className="flex flex-col">
            <p className="text-[10px] font-black tracking-[0.2em] opacity-40">MONDAY, OCT 24</p>
            <h2 className="text-3xl font-black tracking-tighter">AURA <span className="text-brand">STUDY.</span></h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-10 mr-10 font-black text-xs tracking-widest opacity-40">
              <div className="flex flex-col items-center">
                <span>STREAK</span>
                <span className="text-xl text-brand-green italic">{userProfile.streak}</span>
              </div>
              <div className="flex flex-col items-center">
                <span>XP</span>
                <span className="text-xl italic">{userProfile.points}</span>
              </div>
            </div>
            <button className="brutalist-button bg-brand-green" id="header-live-btn">Live Session</button>
            <button className="brutalist-button" id="header-pro-btn">Go Pro</button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-bg-main scroll-smooth">
          <AnimatePresence mode="wait">
            {currentView === 'dashboard' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-10 max-w-7xl mx-auto"
              >
                <div className="mb-12">
                  <h1 className="text-[80px] leading-[0.8] mb-4">
                    Solve <span className="text-brand">Anything.</span>
                  </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 h-[260px]">
                  <div 
                    onClick={() => setIsCaptureOpen(true)}
                    className="brutalist-card p-8 flex flex-col justify-between group cursor-pointer hover:bg-brand hover:text-white"
                    id="dashboard-scan-card"
                  >
                    <span className="text-xs font-black tracking-[0.2em]">01. PHOTO SCAN</span>
                    <div className="flex flex-col">
                      <p className="text-3xl font-black leading-tight">UPLOAD<br/>TEXTBOOK</p>
                      <Camera className="h-8 w-8 mt-4" />
                    </div>
                  </div>

                  <div 
                    onClick={() => setIsCaptureOpen(true)}
                    className="brutalist-card p-8 flex flex-col justify-between hover:bg-black hover:text-white cursor-pointer"
                    id="dashboard-voice-card"
                  >
                    <span className="text-xs font-black tracking-[0.2em]">02. VOICE ASK</span>
                    <div className="flex flex-col">
                      <p className="text-3xl font-black leading-tight">DESCRIBE<br/>DILEMMA</p>
                      <Mic className="h-8 w-8 mt-4" />
                    </div>
                  </div>

                  <div 
                    onClick={() => setIsCaptureOpen(true)}
                    className="bg-brand-yellow border-2 border-black p-8 flex flex-col justify-between cursor-pointer hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
                    id="dashboard-text-card"
                  >
                    <span className="text-xs font-black tracking-[0.2em]">03. TEXT QUERY</span>
                    <div className="flex flex-col">
                      <p className="text-3xl font-black leading-tight">TYPE<br/>QUESTION</p>
                      <div className="mt-4 text-4xl font-black italic">→</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 border-t-2 border-black pt-12">
                  <div className="flex-1">
                    <h3 className="text-xs font-black uppercase tracking-widest mb-8 opacity-40">Recent Solutions</h3>
                    <div className="space-y-4">
                      {[1, 2].map((i) => (
                        <div key={i} className="flex items-center gap-6 p-6 bg-white border-2 border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all group cursor-pointer">
                          <div className={cn("w-14 h-14 border-2 border-black flex items-center justify-center text-white font-black text-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]", i === 1 ? "bg-brand" : "bg-brand-green")}>
                            {i === 1 ? "AI" : "V"}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-bold tracking-tight">Quantum Physics: Wave Mechanics</h4>
                            <p className="text-[10px] font-black opacity-40 mt-1 uppercase tracking-widest">4m Video • Generated 2h ago</p>
                          </div>
                          <button className="brutalist-button py-2 px-4 text-[10px]">Play</button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="w-full lg:w-[400px]">
                    <div className="bg-white border-2 border-black p-8 relative">
                      <div className="absolute -top-4 -right-4 bg-black text-white px-3 py-1.5 text-[10px] font-black tracking-widest uppercase">Tutor Active</div>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full border-2 border-black bg-slate-200 overflow-hidden">
                          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie" alt="Tutor" />
                        </div>
                        <div>
                          <p className="text-base font-black">Prof. Elara</p>
                          <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">Mathematics</p>
                        </div>
                      </div>
                      <p className="text-lg italic font-medium leading-snug mb-8">"I noticed you struggled with calculus last session. Should we generate a refresher?"</p>
                      <div className="flex flex-col gap-3">
                        <button className="brutalist-button text-left w-full hover:bg-slate-50">Yes, Start Refresher</button>
                        <button className="brutalist-button text-left w-full text-brand hover:bg-slate-50">Ask something else</button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentView === 'solution' && activeSolution && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <SolutionViewer 
                  solution={activeSolution} 
                  onClose={() => setCurrentView('dashboard')} 
                />
              </motion.div>
            )}

            {currentView === 'history' && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="p-10 max-w-5xl mx-auto"
              >
                <div className="mb-12 border-b-2 border-black pb-8">
                  <h2 className="text-6xl font-black tracking-tighter uppercase mb-4">Your <span className="text-brand">Library.</span></h2>
                  <p className="text-xl font-bold opacity-40 italic lowercase">Every doubt solved, every concept archived for your review.</p>
                </div>
                <div className="space-y-6">
                  {history.map((item) => (
                    <div 
                      key={item.id} 
                      className="brutalist-card p-8 flex items-center justify-between hover:bg-brand-yellow/10 transition-all cursor-pointer group"
                      id={`history-item-${item.id}`}
                    >
                      <div className="flex items-center gap-8">
                        <div className="w-16 h-16 border-4 border-black bg-white flex items-center justify-center font-black text-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
                          {item.subject[0]}
                        </div>
                        <div>
                          <p className="text-[10px] font-black tracking-widest uppercase opacity-40 mb-1">{item.subject} • {item.type}</p>
                          <h4 className="text-2xl font-black tracking-tighter uppercase">{item.title}</h4>
                          <p className="text-xs font-bold italic opacity-40 mt-1">{item.date}</p>
                        </div>
                      </div>
                      <button className="brutalist-button px-8 py-4 bg-black text-white hover:bg-brand">Review</button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {currentView === 'tutors' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="p-10 max-w-7xl mx-auto"
              >
                <div className="mb-12 border-b-2 border-black pb-8">
                  <h2 className="text-6xl font-black tracking-tighter uppercase mb-4">The <span className="text-brand">Mentor</span> Circle</h2>
                  <p className="text-xl font-bold opacity-40 italic lowercase">Pick a guide that matches your specific learning wavelength.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {TUTORS.map(t => (
                    <button
                      key={t.id}
                      onClick={() => { setActiveTutor(t); setCurrentView('chat'); }}
                      className="brutalist-card p-10 flex gap-10 text-left hover:bg-brand-yellow transition-all group"
                      id={`full-tutor-${t.id}`}
                    >
                      <div className={cn("h-32 w-32 border-4 border-black flex items-center justify-center text-6xl shrink-0 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all", t.color)}>
                        {t.avatar}
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-4xl font-black tracking-tighter uppercase">{t.name}</h4>
                          <span className="text-[10px] font-black uppercase tracking-widest text-brand px-3 py-1 border-2 border-brand">Expert Tutor</span>
                        </div>
                        <p className="text-sm font-black uppercase tracking-[0.2em] mb-4 opacity-100">{t.specialty} Division</p>
                        <p className="text-lg font-bold opacity-60 tracking-tight leading-tight line-clamp-2 italic">{t.style}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentView === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-10 max-w-3xl mx-auto"
              >
                <div className="brutalist-card p-12 bg-white">
                  <h2 className="text-5xl font-black tracking-tighter uppercase mb-8 border-b-4 border-black pb-6">Account <span className="text-brand">Settings.</span></h2>
                  
                  <div className="space-y-10">
                    <div className="flex items-center gap-10">
                      <div className="relative group">
                        <div className="h-40 w-40 border-4 border-black bg-slate-100 overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                          <img src={userProfile.avatar} alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        <button 
                          onClick={() => setUserProfile(p => ({ ...p, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}` }))}
                          className="absolute -bottom-4 -right-4 brutalist-button bg-brand-yellow p-4"
                          id="change-avatar-btn"
                        >
                          <Camera className="h-6 w-6" />
                        </button>
                      </div>
                      <div className="flex-1">
                        <label className="text-[10px] font-black tracking-widest uppercase opacity-40 block mb-2">Display Name</label>
                        <input 
                          type="text" 
                          value={userProfile.name}
                          onChange={(e) => setUserProfile(p => ({ ...p, name: e.target.value }))}
                          className="w-full text-4xl font-black uppercase tracking-tighter border-b-4 border-black outline-none focus:text-brand transition-colors"
                          placeholder="Your Name"
                          id="settings-name-input"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="p-6 border-2 border-black bg-brand-green/10">
                         <p className="text-[10px] font-black tracking-widest uppercase mb-1">Total XP</p>
                         <p className="text-4xl font-black tracking-tighter uppercase">{userProfile.points}</p>
                      </div>
                      <div className="p-6 border-2 border-black bg-brand/10">
                         <p className="text-[10px] font-black tracking-widest uppercase mb-1">Rank</p>
                         <p className="text-4xl font-black tracking-tighter uppercase">{userProfile.level}</p>
                      </div>
                    </div>

                    <div className="pt-6">
                      <button 
                        onClick={() => setCurrentView('dashboard')}
                        className="brutalist-button w-full py-6 text-xl bg-black text-white hover:bg-brand"
                        id="save-settings-btn"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentView === 'chat' && activeTutor && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 md:p-8 flex-1"
              >
                <TutorChat tutor={activeTutor} onBack={() => setCurrentView('tutors')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Global Floating Action */}
        <div className="absolute bottom-10 right-10 z-50">
          <button 
            onClick={() => setIsCaptureOpen(true)}
            className="h-20 w-20 bg-brand-yellow text-black border-4 border-black flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group"
            id="global-fab"
          >
            <Camera className="h-10 w-10 group-hover:rotate-12 transition-transform" />
          </button>
        </div>

        {/* Capture Portal */}
        <CapturePortal 
          isOpen={isCaptureOpen} 
          onClose={() => setIsCaptureOpen(false)} 
          onSolve={handleSolve}
        />

        {/* Solving Loader Overlay */}
        <AnimatePresence>
          {isSolving && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-indigo-600 flex flex-col items-center justify-center text-white"
            >
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="mb-8"
              >
                <BrainCircuit className="h-20 w-20 opacity-50" />
              </motion.div>
              <motion.h2 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-3xl font-bold mb-4"
              >
                Generating Depth...
              </motion.h2>
              <p className="text-indigo-100 text-lg">Our AI is drafting step-by-step videos and slides.</p>
              <div className="mt-12 flex gap-4">
                {[0, 1, 2].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                    className="h-3 w-3 rounded-full bg-white"
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
