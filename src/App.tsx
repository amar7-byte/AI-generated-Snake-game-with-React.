import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, Database, Wifi, Activity, ShieldAlert } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [booting, setBooting] = useState(true);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 2000);
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  if (booting) {
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center font-pixel text-[var(--neon-cyan)] gap-4">
        <motion.div 
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="text-4xl glitch-text"
        >
          INITIALIZING_NEON_OS...
        </motion.div>
        <div className="w-64 h-2 neon-border overflow-hidden">
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="w-full h-full bg-[var(--neon-cyan)]"
          />
        </div>
        <div className="text-[10px] font-mono opacity-50 uppercase tracking-widest">
          Kernel: 0.4.2 // User: {process.env.USER || 'GUEST_001'}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden flex flex-col scanlines crt-flicker">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Header */}
      <header className="h-16 border-b border-[var(--neon-cyan)]/30 bg-black/80 flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-4">
          <Terminal className="text-[var(--neon-cyan)]" />
          <h1 className="font-pixel text-3xl text-[var(--neon-cyan)] glitch-text tracking-tighter">
            NEON_SNAKE_OS_v1.0
          </h1>
        </div>
        
        <div className="flex items-center gap-8 font-mono text-[10px] text-white/60 tracking-widest uppercase">
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-[var(--neon-magenta)]" />
            <span>CPU_LOAD: 42%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi size={14} className="text-[var(--neon-cyan)]" />
            <span>NET_STATUS: STABLE</span>
          </div>
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-green-500" />
            <span>{time.toLocaleTimeString()}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-8 gap-8 relative z-10">
        {/* Left Sidebar - Stats */}
        <div className="hidden xl:flex flex-col gap-4 w-64">
          <div className="p-4 neon-border bg-black/60">
            <h4 className="font-pixel text-[var(--neon-cyan)] mb-2">SYSTEM_LOGS</h4>
            <div className="text-[9px] font-mono text-white/40 space-y-1">
              <p>[09:21:44] HANDSHAKE_SUCCESS</p>
              <p>[09:21:45] LOADING_SNAKE_MODULE</p>
              <p>[09:21:46] AUDIO_BUFFER_SYNC</p>
              <p className="text-[var(--neon-magenta)] animate-pulse">[09:21:47] GLITCH_DETECTED_IN_SECTOR_7</p>
            </div>
          </div>
          <div className="p-4 neon-border-magenta bg-black/60">
            <h4 className="font-pixel text-[var(--neon-magenta)] mb-2">SECURITY_PROTOCOL</h4>
            <div className="flex items-center gap-2 text-[var(--neon-magenta)]">
              <ShieldAlert size={16} />
              <span className="text-[10px] font-mono">ENCRYPTION_ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Center - Game */}
        <div className="flex flex-col items-center gap-6">
          <SnakeGame />
        </div>

        {/* Right - Music Player */}
        <div className="flex flex-col items-center gap-6">
          <MusicPlayer />
          
          {/* Extra Visualizer */}
          <div className="w-full h-32 neon-border bg-black/60 p-4 flex items-end justify-between gap-1 overflow-hidden">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div 
                key={i}
                animate={{ height: [`${Math.random() * 100}%`, `${Math.random() * 100}%`, `${Math.random() * 100}%`] }}
                transition={{ repeat: Infinity, duration: 0.3 + i * 0.05 }}
                className="flex-1 bg-[var(--neon-cyan)]/30 border-t-2 border-[var(--neon-cyan)]"
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-8 border-t border-[var(--neon-cyan)]/20 bg-black/90 flex items-center justify-between px-6 text-[9px] font-mono text-white/30 tracking-[0.3em] uppercase z-10">
        <div>(C) 2026 NEON_GEN_SYSTEMS // ALL_RIGHTS_RESERVED</div>
        <div className="flex gap-4">
          <span className="text-[var(--neon-cyan)]">MEM: 1024MB</span>
          <span className="text-[var(--neon-magenta)]">SWAP: 2048MB</span>
        </div>
      </footer>

      {/* Random Glitch Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-1 bg-[var(--neon-magenta)]/20 blur-sm animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-1 h-32 bg-[var(--neon-cyan)]/20 blur-sm animate-pulse"></div>
    </div>
  );
}
