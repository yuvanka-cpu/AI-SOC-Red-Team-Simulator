import React from 'react';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';

interface ReplayPlayerProps {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
}

export const ReplayPlayer: React.FC<ReplayPlayerProps> = ({
  currentStep,
  totalSteps,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrev,
  onReset
}) => {
  return (
    <div className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="flex items-center space-x-2 text-xs font-semibold text-slate-200">
        <RotateCcw className="w-4 h-4 text-cyan-400" />
        <span>Scenario Step-by-Step Replay Player</span>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={onReset}
          className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition text-xs"
          title="Reset Replay"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={onPrev}
          disabled={currentStep <= 0}
          className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 transition text-xs"
        >
          <SkipBack className="w-4 h-4" />
        </button>

        <button
          onClick={onTogglePlay}
          className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition flex items-center space-x-1.5 shadow-neon-cyan text-xs"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{isPlaying ? 'Pause Replay' : 'Play Replay'}</span>
        </button>

        <button
          onClick={onNext}
          disabled={currentStep >= totalSteps - 1}
          className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 transition text-xs"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      <div className="text-xs font-mono text-cyan-400">
        Step {currentStep + 1} / {totalSteps}
      </div>
    </div>
  );
};
