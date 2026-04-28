import React, { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, User, Bot, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { getTutorResponse } from '../services/geminiService';
import { cn } from '../lib/utils';

export interface Tutor {
  id: string;
  name: string;
  specialty: string;
  style: string;
  avatar: string;
  color: string;
}

export const TUTORS: Tutor[] = [
  { id: 'maxwell', name: 'Dr. Maxwell', specialty: 'Science', style: 'Engaging & Conceptual', avatar: '🔭', color: 'bg-blue-500' },
  { id: 'sophie', name: 'Ms. Sophie', specialty: 'Literature', style: 'Empathetic & Narrative', avatar: '📚', color: 'bg-rose-500' },
  { id: 'euler', name: 'Euler AI', specialty: 'Mathematics', style: 'Step-by-step & Logical', avatar: '📐', color: 'bg-indigo-500' },
  { id: 'ben', name: 'Mentor Ben', specialty: 'Productivity', style: 'Motivational & Practical', avatar: '🎯', color: 'bg-emerald-500' },
];

interface TutorChatProps {
  tutor: Tutor;
  onBack: () => void;
}

export const TutorChat: React.FC<TutorChatProps> = ({ tutor, onBack }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', parts: [{ text: string }] }[]>([
    { role: 'model', parts: [{ text: `Hello! I'm ${tutor.name}, your ${tutor.specialty} guide. How can I illuminate your learning path today?` }] }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    const newHistory = [...messages, { role: 'user', parts: [{ text: userMessage }] }] as { role: 'user' | 'model', parts: [{ text: string }] }[];
    
    setInput('');
    setMessages(newHistory);
    setIsLoading(true);

    try {
      const response = await getTutorResponse(tutor.name, tutor.style, messages, userMessage);
      setMessages([...newHistory, { role: 'model', parts: [{ text: response }] }]);
    } catch (error) {
      console.error(error);
      setMessages([...newHistory, { role: 'model', parts: [{ text: "I'm having trouble connecting to the logic core. Please try asking again!" }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[85vh] max-w-5xl mx-auto bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
      <header className="px-10 py-8 border-b-2 border-black flex items-center justify-between bg-white relative z-10">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-3 border-2 border-black bg-white hover:bg-brand-yellow transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-0.5 active:translate-y-0.5" id="back-btn">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div className={cn("h-14 w-14 border-2 border-black flex items-center justify-center text-3xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]", tutor.color)}>
            {tutor.avatar}
          </div>
          <div>
            <h3 className="font-black text-2xl leading-none uppercase tracking-tighter">{tutor.name}</h3>
            <p className="text-[10px] font-black opacity-40 uppercase tracking-[0.2em] mt-1">{tutor.style}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 border-2 border-black bg-brand-green text-white text-[10px] font-black tracking-widest shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)]">
          <div className="h-2 w-2 bg-white animate-pulse" />
          ONLINE
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-[#FDFDFD]" ref={scrollRef}>
        {messages.map((m, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={i}
            className={cn(
              "flex gap-6 max-w-[85%]",
              m.role === 'user' ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "h-12 w-12 border-2 border-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
              m.role === 'user' ? "bg-brand-yellow" : tutor.color + " text-white"
            )}>
              {m.role === 'user' ? <User className="h-6 w-6 text-black" /> : <Bot className="h-6 w-6" />}
            </div>
            <div className={cn(
              "p-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
              m.role === 'user' ? "bg-black text-white" : "bg-white"
            )}>
              <div className={cn(
                "prose prose-lg max-w-none font-bold tracking-tight lowercase first-letter:uppercase",
                m.role === 'user' ? "prose-invert" : ""
              )}>
                <ReactMarkdown>{m.parts[0].text}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex gap-6">
            <div className={cn("h-12 w-12 border-2 border-black flex items-center justify-center text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]", tutor.color)}>
              <Bot className="h-6 w-6" />
            </div>
            <div className="bg-white p-4 border-2 border-dashed border-black flex gap-2 items-center">
              {[0, 1, 2].map(dot => (
                <motion.div
                  key={dot}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: dot * 0.1 }}
                  className="h-2 w-2 bg-black"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-10 bg-white border-t-2 border-black">
        <div className="relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Ask ${tutor.name} anything...`}
            className="w-full pl-8 pr-24 py-6 border-2 border-black outline-none focus:bg-slate-50 text-xl font-bold tracking-tight lowercase first-letter:uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            id="chat-input"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 top-3 bottom-3 px-8 bg-black text-white font-black uppercase text-xs tracking-widest hover:bg-brand active:translate-x-1 active:translate-y-1 transition-all disabled:opacity-20"
            id="send-chat-btn"
          >
            <Send className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
