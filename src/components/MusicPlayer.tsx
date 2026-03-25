import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "CYBER_PULSE_01",
    artist: "NEON_GEN_AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--neon-cyan)"
  },
  {
    id: 2,
    title: "GLITCH_CORE_X",
    artist: "BIT_CRUSHER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--neon-magenta)"
  },
  {
    id: 3,
    title: "VOID_RUNNER_2049",
    artist: "SYNTH_WAVE_BOT",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00ff00"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="flex flex-col gap-4 p-6 neon-border-magenta bg-black/80 w-full max-w-md relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-[var(--neon-magenta)]/20 overflow-hidden">
        <motion.div 
          className="h-full bg-[var(--neon-magenta)] shadow-[0_0_10px_var(--neon-magenta)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center gap-4">
        <div className="w-16 h-16 neon-border-magenta flex items-center justify-center bg-gray-900 relative">
          <Music className="text-[var(--neon-magenta)] w-8 h-8" />
          {isPlaying && (
            <div className="absolute inset-0 flex items-end justify-center gap-1 p-2">
              {[1, 2, 3, 4].map((i) => (
                <motion.div 
                  key={i}
                  animate={{ height: ['20%', '80%', '40%', '100%', '20%'] }}
                  transition={{ repeat: Infinity, duration: 0.5 + i * 0.1 }}
                  className="w-1 bg-[var(--neon-magenta)]"
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="flex flex-col"
            >
              <h3 className="font-pixel text-2xl text-[var(--neon-magenta)] glitch-text truncate">
                {currentTrack.title}
              </h3>
              <p className="text-[10px] text-white/60 font-mono tracking-widest uppercase">
                {currentTrack.artist} // STREAM_ID: {currentTrack.id.toString().padStart(4, '0')}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex justify-between items-center mt-4">
        <div className="flex gap-4">
          <button onClick={handlePrev} className="text-white/60 hover:text-[var(--neon-magenta)] transition-colors">
            <SkipBack size={24} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full border border-[var(--neon-magenta)] flex items-center justify-center text-[var(--neon-magenta)] hover:bg-[var(--neon-magenta)] hover:text-black transition-all shadow-[0_0_15px_var(--neon-magenta)]"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={handleNext} className="text-white/60 hover:text-[var(--neon-magenta)] transition-colors">
            <SkipForward size={24} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-white/40">
          <Volume2 size={16} />
          <div className="w-20 h-1 bg-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-[var(--neon-magenta)]/40 w-3/4" />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-1 h-8 opacity-30">
        {Array.from({ length: 12 }).map((_, i) => (
          <div 
            key={i} 
            className="bg-[var(--neon-magenta)]" 
            style={{ 
              height: `${Math.random() * 100}%`,
              opacity: Math.random()
            }} 
          />
        ))}
      </div>
    </div>
  );
}
