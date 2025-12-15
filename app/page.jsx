'use client';

import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Coffee, Brain, Zap } from 'lucide-react';

export default function Home() {
  // --- STATE SEDERHANA ---
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 menit dalam detik
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('FOCUS'); // 'FOCUS' atau 'BREAK'

  // --- LOGIKA TIMER (useEffect) ---
  useEffect(() => {
    let interval = null;
    
    // Jika aktif dan waktu masih ada, kurangi 1 detik
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Waktu habis
      setIsActive(false);
    }

    // Bersihkan interval saat komponen berubah (wajib di React)
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // --- ACTIONS ---
  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'FOCUS' ? 25 * 60 : 5 * 60);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === 'FOCUS' ? 25 * 60 : 5 * 60);
  };

  // Format Menit:Detik (Contoh: 25:00)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Hitung progress bar (0% - 100%)
  const totalTime = mode === 'FOCUS' ? 25 * 60 : 5 * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className={`min-h-screen transition-colors duration-700 font-sans flex items-center justify-center p-6
      ${mode === 'FOCUS' ? 'bg-slate-900 text-purple-100' : 'bg-slate-800 text-teal-100'}`}>
      
      <main className="w-full max-w-md">
        
        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Zen Focus</h1>
          <p className="opacity-60 text-sm">Stay productive, stay calm.</p>
        </div>

        {/* CARD UTAMA */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          
          {/* Progress Bar di Background */}
          <div 
            className={`absolute bottom-0 left-0 h-1 transition-all duration-1000 ease-linear ${mode === 'FOCUS' ? 'bg-purple-500' : 'bg-teal-500'}`} 
            style={{ width: `${progress}%` }}
          />

          {/* MODE SWITCHER */}
          <div className="flex bg-black/20 rounded-full p-1 mb-10">
            <button 
              onClick={() => switchMode('FOCUS')}
              className={`flex-1 py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all
              ${mode === 'FOCUS' ? 'bg-purple-600 shadow-lg text-white' : 'text-slate-400 hover:text-white'}`}
            >
              <Brain size={16} /> Focus
            </button>
            <button 
              onClick={() => switchMode('BREAK')}
              className={`flex-1 py-2 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all
              ${mode === 'BREAK' ? 'bg-teal-600 shadow-lg text-white' : 'text-slate-400 hover:text-white'}`}
            >
              <Coffee size={16} /> Break
            </button>
          </div>

          {/* ANGKA TIMER */}
          <div className="text-center py-6">
            <div className={`text-8xl font-bold tracking-tighter tabular-nums transition-colors duration-500
              ${isActive ? (mode === 'FOCUS' ? 'text-purple-400' : 'text-teal-400') : 'text-slate-200'}`}>
              {formatTime(timeLeft)}
            </div>
            <p className="mt-4 text-sm font-medium uppercase tracking-widest opacity-50">
              {isActive ? 'Time is flowing...' : 'Ready to start?'}
            </p>
          </div>

          {/* CONTROLS */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button 
              onClick={resetTimer}
              className="p-4 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all"
            >
              <RotateCcw size={24} />
            </button>

            <button 
              onClick={toggleTimer}
              className={`p-6 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all text-white
              ${mode === 'FOCUS' ? 'bg-gradient-to-r from-purple-600 to-indigo-600' : 'bg-gradient-to-r from-teal-500 to-emerald-500'}`}
            >
              {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
            </button>
          </div>

        </div>

        {/* FOOTER QUOTE */}
        <div className="mt-12 text-center opacity-40 text-xs flex items-center justify-center gap-2">
          <Zap size={12} />
          <span>Dibuat dengan Next.js & Tailwind</span>
        </div>
      </main>
    </div>
  );
}