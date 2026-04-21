/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame.tsx';
import MusicPlayer from './components/MusicPlayer.tsx';
import Playlist from './components/Playlist.tsx';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const PLAYLIST: Track[] = [
  {
    id: 1,
    title: "Quantum Echo",
    artist: "AI Soundscape",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/cyber1/300/300"
  },
  {
    id: 2,
    title: "Cyber Drift",
    artist: "Digital Echo",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/cyber2/300/300"
  },
  {
    id: 3,
    title: "Void Runner",
    artist: "Deep Grid",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/cyber3/300/300"
  }
];

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  const currentTrack = PLAYLIST[currentTrackIndex];

  return (
    <div className="fixed inset-0 bg-[#050505] text-[#00FF00] font-mono overflow-hidden flex flex-col p-6 selection:bg-[#00FF00]/30">
      {/* Header: System Status */}
      <header className="flex justify-between items-center border-b border-[#00FF00]/30 pb-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 bg-[#00FF00] rounded-full animate-pulse shadow-[0_0_10px_#00FF00]"></div>
          <span className="text-xs tracking-[0.2em] uppercase font-bold">System Status: Optimal</span>
          <span className="text-[#FF00FF] text-xs opacity-70 font-bold hidden sm:inline">// User: Neo_Player</span>
        </div>
        <h1 className="text-2xl font-black italic tracking-tighter text-[#FF00FF]">NEON_RECOIL_OS</h1>
        <div className="text-xs font-bold opacity-70">VOL: 84% | RAM: 12.4GB</div>
      </header>

      <div className="flex-1 grid grid-cols-12 gap-6 items-start overflow-y-auto custom-scrollbar">
        {/* Left Column: Playlist & Score */}
        <div className="col-span-12 lg:col-span-3 space-y-6">
          <Playlist 
            tracks={PLAYLIST} 
            currentTrackIndex={currentTrackIndex} 
            onTrackSelect={(index) => {
              setCurrentTrackIndex(index);
              setIsPlaying(true);
            }} 
          />
          
          <div className="border border-[#FF00FF]/50 p-6 bg-[#0A0A0A] flex flex-col items-center justify-center shadow-[0_0_20px_rgba(255,0,255,0.05)]">
            <div className="text-4xl font-black text-[#FF00FF] tabular-nums tracking-tighter">
              {score.toString().padStart(3, '0')}
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] mt-2 font-bold opacity-60">Current_Score</div>
          </div>

          <div className="border border-[#00FF00]/30 p-4 bg-[#0A0A0A] flex flex-col items-center justify-center opacity-70">
            <div className="text-xl font-bold text-[#00FF00] tabular-nums">
              {highScore.toString().padStart(3, '0')}
            </div>
            <div className="text-[10px] uppercase tracking-widest mt-1 font-bold">High_Score</div>
          </div>
        </div>

        {/* Center: Game Window */}
        <div className="col-span-12 lg:col-span-6 flex flex-col items-center">
          <div className="relative p-1 bg-gradient-to-br from-[#00FF00] via-[#FF00FF] to-[#00FF00] rounded-sm shadow-[0_0_40px_rgba(0,255,0,0.1)]">
            <div className="bg-[#000] relative overflow-hidden flex items-center justify-center p-2">
              <SnakeGame onScoreChange={handleScoreChange} isPaused={false} />
              
              {/* Grid Background Overlay (Visual Only) */}
              <div className="absolute inset-0 pointer-events-none opacity-5" style={{ backgroundImage: 'radial-gradient(#00FF00 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            </div>
          </div>
          
          <div className="mt-6 flex flex-wrap justify-center gap-6">
            <div className="text-[10px] uppercase font-bold opacity-40 hover:opacity-100 transition-opacity">FPS: 60.0</div>
            <div className="text-[10px] uppercase font-bold opacity-40 hover:opacity-100 transition-opacity">LATENCY: 12ms</div>
            <div className="text-[10px] uppercase font-bold opacity-40 hover:opacity-100 transition-opacity">OBJECTS: 14</div>
            <div className="text-[10px] uppercase font-bold text-[#FF00FF] animate-pulse">SNAKE_ACTIVE</div>
          </div>
        </div>

        {/* Right Column: Visualizer & Controls */}
        <div className="col-span-12 lg:col-span-3">
          <MusicPlayer 
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying(!isPlaying)}
            onNext={() => setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length)}
            onPrev={() => setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length)}
          />
        </div>
      </div>

      {/* Footer: Global Stats */}
      <footer className="mt-8 flex justify-between text-[10px] uppercase tracking-tighter border-t border-[#00FF00]/20 pt-4 opacity-40 font-bold">
        <div>CORE_TEMP: 42C // ENGINE: DARK_NEON_V5</div>
        <div className="hidden md:block">SEGMENT_MAP: // 0xAF42 // 0x7E1B // 0xCC09</div>
        <div>(C) 2026 AIS_NEURAL_CORP // TIME: {new Date().toLocaleTimeString()}</div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 255, 0, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 0, 0.2);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 0, 0.4);
        }
      `}} />
    </div>
  );
}
