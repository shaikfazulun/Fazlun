import React from 'react';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

interface PlaylistProps {
  tracks: Track[];
  currentTrackIndex: number;
  onTrackSelect: (index: number) => void;
}

const Playlist: React.FC<PlaylistProps> = ({ tracks, currentTrackIndex, onTrackSelect }) => {
  return (
    <div className="border border-[#00FF00]/50 p-4 bg-[#0A0A0A] shadow-[0_0_15px_rgba(0,255,0,0.1)] h-fit">
      <h2 className="text-xs uppercase tracking-widest mb-4 opacity-60 font-bold text-[#00FF00]">Neural_Library</h2>
      <div className="space-y-2">
        {tracks.map((track, index) => (
          <div
            key={track.id}
            onClick={() => onTrackSelect(index)}
            className={`p-3 transition-all flex flex-col gap-1 cursor-pointer border-l-2 ${
              currentTrackIndex === index
                ? 'bg-[#00FF00]/10 border-[#00FF00]'
                : 'hover:bg-[#00FF00]/5 border-transparent'
            }`}
          >
            <span className={`text-sm font-bold ${currentTrackIndex === index ? 'text-[#00FF00]' : 'text-white/80'}`}>
              {index + 1 < 10 ? `0${index + 1}` : index + 1}. {track.title.toUpperCase()}
            </span>
            <span className="text-[10px] opacity-60 font-mono">
              {track.artist.toUpperCase()} // 03:42
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Playlist;
