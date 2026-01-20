
import React, { useState } from 'react';
import { Play, SkipBack, SkipForward, Maximize2, RefreshCw, Type, Book as BookIcon, Volume2, Search, ChevronRight, Settings2, MoreHorizontal } from 'lucide-react';
import { GENESIS_VERSES } from '../constants';

const BibleReader: React.FC = () => {
  const [fontSize, setFontSize] = useState(1.1);
  const [autoAdvance, setAutoAdvance] = useState(true);

  return (
    <main className="flex-1 flex flex-col bg-black overflow-hidden relative" dir="rtl">
      {/* Dynamic Sub-Header */}
      <div className="h-14 bg-neutral-900/40 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-dimWhite hover:text-white cursor-pointer transition-colors"><Search size={14} /></div>
          <div className="flex items-center gap-2">
            <span className="font-black text-white text-sm">پیدایش</span>
            <div className="w-1 h-1 rounded-full bg-cyan-500 opacity-50" />
            <span className="font-mono text-dimWhite text-xs">فصل ۱</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 bg-neutral-800/50 px-3 py-1.5 rounded-full border border-white/5">
             <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
               در حال پخش
             </span>
          </div>
          <div className="h-4 w-px bg-white/10 hidden sm:block" />
          <button className="p-2 hover:bg-white/5 rounded-xl transition-colors"><Settings2 size={16} className="text-dimWhite" /></button>
        </div>
      </div>

      {/* Ultra-Premium Floating Media Player */}
      <div 
        id="player-toolbar-tour" 
        className="fixed bottom-28 sm:bottom-auto sm:top-24 left-1/2 -translate-x-1/2 flex items-center gap-1 sm:gap-4 rounded-[2.5rem] bg-neutral-800/90 p-2 sm:p-2.5 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.8)] z-50 border border-white/10 w-[94vw] sm:w-auto"
        dir="ltr"
      >
        {/* Play Controls */}
        <div className="flex items-center gap-1 sm:gap-2 pr-1 sm:pr-2 border-r border-white/10">
          <button className="w-10 sm:w-14 h-10 sm:h-14 rounded-full bg-blue-gradient text-primary hover:scale-105 active:scale-90 transition-all flex items-center justify-center shadow-xl shadow-cyan-500/20" title="Play">
            <Play size={24} fill="currentColor" className="ml-1" />
          </button>
          <div className="flex gap-0.5">
            <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-all"><SkipBack size={18} /></button>
            <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-all"><SkipForward size={18} /></button>
          </div>
        </div>

        {/* Feature Switches */}
        <div className="flex items-center px-1 sm:px-4 gap-2 sm:gap-6">
           <div className="flex items-center gap-1 sm:gap-3">
              <div className="p-2 rounded-full bg-white/5 text-gray-400"><Type size={16} /></div>
              <div className="flex items-center bg-neutral-900 rounded-full p-1 border border-white/5 shadow-inner">
                <button onClick={() => setFontSize(f => Math.max(0.8, f - 0.1))} className="w-8 h-8 rounded-full hover:bg-neutral-800 flex items-center justify-center text-xs font-bold transition-all">-</button>
                <div className="w-px h-4 bg-white/10" />
                <button onClick={() => setFontSize(f => Math.min(2.0, f + 0.1))} className="w-8 h-8 rounded-full hover:bg-neutral-800 flex items-center justify-center text-xs font-bold transition-all">+</button>
              </div>
           </div>

           <div className="hidden sm:flex items-center gap-3">
              <div className="p-2 rounded-full bg-white/5 text-gray-400"><BookIcon size={16} /></div>
              <select className="bg-neutral-900 text-white rounded-full px-4 py-2 border border-white/5 text-[11px] font-bold outline-none cursor-pointer hover:bg-neutral-800 transition-all appearance-none">
                <option>Multi-Language</option>
                <option>Persian (TPV)</option>
                <option>English (KJV)</option>
              </select>
           </div>

           <button 
             onClick={() => setAutoAdvance(!autoAdvance)}
             className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${autoAdvance ? 'bg-emerald-500/10 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)] border border-emerald-500/20' : 'bg-white/5 text-gray-500'}`}
             title="Loop/Auto Advance"
           >
             <RefreshCw size={18} className={autoAdvance ? 'animate-spin-slow' : ''} />
           </button>
        </div>

        <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 transition-all ml-1"><MoreHorizontal size={20} /></button>
      </div>

      {/* Content Container */}
      <div className="flex-1 overflow-y-auto bg-neutral-950 p-6 sm:p-12 lg:p-24 pt-48 sm:pt-48 scrollbar-thin">
        <div className="max-w-4xl mx-auto">
          <div className="text-right mb-16 space-y-4">
            <div className="flex items-center gap-3 text-cyan-500 mb-2">
              <div className="w-12 h-1 bg-cyan-500 rounded-full" />
              <span className="text-xs font-black uppercase tracking-widest">فصل اول</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-white leading-tight">پیدایش</h1>
          </div>
          
          <div className="space-y-12">
            {GENESIS_VERSES.map(verse => (
              <div 
                key={verse.id} 
                className={`group relative transition-all duration-500 p-8 sm:p-10 rounded-[3rem] border border-transparent hover:border-white/10 hover:bg-white/[0.02] ${verse.id === 1 ? 'bg-cyan-900/5 border-cyan-500/10 shadow-2xl' : ''}`}
                style={{ fontSize: `${fontSize}rem`, lineHeight: 2.2 }}
              >
                <div className="flex gap-8">
                  <div className="shrink-0">
                    <div className="w-14 h-14 rounded-3xl bg-neutral-900 border border-white/5 flex items-center justify-center text-cyan-500 font-black text-2xl shadow-xl group-hover:scale-110 transition-transform">
                      {verse.verseNum}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-200 font-vazir leading-relaxed tracking-wide opacity-90 group-hover:opacity-100 transition-opacity">
                      {verse.text}
                    </p>
                    <div className="opacity-0 group-hover:opacity-100 transition-all flex gap-8 mt-8 text-[11px] font-black text-dimWhite uppercase tracking-widest border-t border-white/5 pt-6">
                       <button className="hover:text-cyan-400 flex items-center gap-2 transition-colors"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />Copy</button>
                       <button className="hover:text-cyan-400 flex items-center gap-2 transition-colors"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />Share</button>
                       <button className="hover:text-cyan-400 flex items-center gap-2 transition-colors"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />Add Note</button>
                       <button className="mr-auto text-emerald-400 flex items-center gap-2"><Volume2 size={14} /> Listen</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default BibleReader;
