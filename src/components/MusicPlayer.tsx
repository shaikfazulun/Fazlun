import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

interface MusicPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ currentTrack, isPlaying, onTogglePlay, onNext, onPrev }) => {
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.error("Audio playback error:", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack.url]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Visualizer Box */}
      <div className="border border-[#00FF00]/50 p-4 bg-[#0A0A0A] h-48 relative overflow-hidden">
        <div className="flex items-end gap-1 h-full">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="w-full bg-[#00FF00]/40"
              animate={isPlaying ? {
                height: [
                  `${Math.random() * 80 + 10}%`,
                  `${Math.random() * 80 + 10}%`,
                  `${Math.random() * 80 + 10}%`
                ]
              } : { height: '10%' }}
              transition={{ repeat: Infinity, duration: 0.5 + Math.random() * 0.5 }}
            />
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-[10px] uppercase tracking-widest bg-[#0A0A0A] px-2 border border-[#00FF00]/20 font-bold text-[#00FF00]">Audio_Waves</span>
        </div>
      </div>

      {/* Controls Box */}
      <div className="border border-[#FF00FF]/50 p-6 bg-[#0A0A0A] space-y-6">
        <div className="flex justify-between items-center px-4">
          <button 
            onClick={onPrev}
            className="text-[#FF00FF] hover:text-white font-black tracking-tighter transition-colors"
          >
            « PREV
          </button>
          <button 
            onClick={onTogglePlay}
            className="w-12 h-12 border-2 border-[#FF00FF] flex items-center justify-center text-xl font-black text-[#FF00FF] hover:bg-[#FF00FF] hover:text-black transition-all active:scale-95 shadow-[0_0_15px_rgba(255,0,255,0.2)]"
          >
            {isPlaying ? 'II' : '▶'}
          </button>
          <button 
            onClick={onNext}
            className="text-[#FF00FF] hover:text-white font-black tracking-tighter transition-colors"
          >
            NEXT »
          </button>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] opacity-60 uppercase font-mono text-[#FF00FF]">
            <span>{audioRef.current ? Math.floor(audioRef.current.currentTime / 60) : 0}:{(audioRef.current ? Math.floor(audioRef.current.currentTime % 60) : 0).toString().padStart(2, '0')}</span>
            <span>{audioRef.current ? Math.floor((audioRef.current.duration || 0) / 60) : 0}:{(audioRef.current ? Math.floor((audioRef.current.duration || 0) % 60) : 0).toString().padStart(2, '0')}</span>
          </div>
          <div className="h-1 bg-white/10 w-full relative">
            <div 
              className="h-full bg-[#FF00FF] shadow-[0_0_10px_#FF00FF] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={onNext}
      />
    </div>
  );
};

export default MusicPlayer;
