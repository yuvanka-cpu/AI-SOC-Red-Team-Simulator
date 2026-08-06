import React from 'react';
import { Bot, Sparkles, Volume2 } from 'lucide-react';

interface AiCommentaryProps {
  commentary: string;
}

export const AiCommentary: React.FC<AiCommentaryProps> = ({ commentary }) => {
  return (
    <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-900 border border-indigo-500/30 flex items-start space-x-3.5 shadow-lg">
      <div className="p-2 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 shrink-0">
        <Bot className="w-5 h-5 animate-bounce" />
      </div>

      <div className="flex-1 space-y-1">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Simulation Tactical Analyst Commentary</span>
          </div>
          <div className="flex items-center space-x-1 text-[10px] text-slate-400 font-mono">
            <Volume2 className="w-3 h-3 text-cyan-400 animate-pulse" />
            <span>Live Feed</span>
          </div>
        </div>

        <p className="text-xs text-slate-200 leading-relaxed font-sans">
          "{commentary || 'Simulation initialised. Waiting for next tactical evaluation...'}"
        </p>
      </div>
    </div>
  );
};
