import React from 'react';
import { Volume2, VolumeX, RotateCcw, Skull, Shuffle } from 'lucide-react';

interface ControlBarProps {
  muted: boolean;
  onToggleMute: () => void;
  onReset: () => void;
  onRandom: () => void;
  onRageQuit: () => void;
}

export const ControlBar: React.FC<ControlBarProps> = ({ muted, onToggleMute, onReset, onRandom, onRageQuit }) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <div className="bg-off-white/80 backdrop-blur-md border border-charcoal/20 rounded-full px-4 py-2 flex items-center gap-4 shadow-xl">
        <button 
          onClick={onToggleMute}
          className="p-2 hover:bg-charcoal/5 rounded-full transition-colors text-charcoal"
          title="Toggle Sound"
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        
        <button 
          onClick={onReset}
          className="p-2 hover:bg-charcoal/5 rounded-full transition-colors text-charcoal"
          title="Reset"
        >
          <RotateCcw size={20} />
        </button>

        {/* Random Button */}
        <button 
          onClick={onRandom}
          className="h-9 px-3 border-2 border-charcoal rounded-md font-mono text-xs font-bold uppercase hover:bg-charcoal hover:text-off-white transition-colors flex items-center gap-2"
          title="Random Open"
        >
          <Shuffle size={14} />
          <span>Random</span>
        </button>

        <div className="w-px h-6 bg-charcoal/20"></div>

        <button 
          onClick={onRageQuit}
          className="bg-charcoal text-off-white px-4 py-2 rounded-full font-mono font-bold text-sm uppercase flex items-center gap-2 hover:bg-folk-red transition-colors animate-pulse-fast hover:animate-none"
        >
          <Skull size={16} />
          <span>Rage Quit</span>
        </button>
      </div>
    </div>
  );
};
