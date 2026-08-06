import React from 'react';
import { SimulationStep } from '../types';
import { ShieldCheck, Crosshair, AlertOctagon, CheckCircle2, ChevronRight } from 'lucide-react';

interface AttackTimelineProps {
  steps: SimulationStep[];
  activeStep: number;
  onSelectStep: (index: number) => void;
}

export const AttackTimeline: React.FC<AttackTimelineProps> = ({
  steps,
  activeStep,
  onSelectStep
}) => {
  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold text-slate-200 flex items-center space-x-2">
          <Crosshair className="w-4 h-4 text-red-400" />
          <span>Interactive Attack Chain & Incident Response Timeline</span>
        </h3>
        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
          {steps.length} Attack Stages
        </span>
      </div>

      {/* Visual Step Timeline bar */}
      <div className="relative flex items-center justify-between py-6 px-2 overflow-x-auto">
        <div className="absolute left-6 right-6 top-1/2 h-0.5 bg-slate-800 -translate-y-1/2 -z-0"></div>

        {steps.map((step, idx) => {
          const isSelected = activeStep === idx;
          const isDetected = step.blue_team_detected;

          return (
            <div
              key={step.step_id}
              onClick={() => onSelectStep(idx)}
              className="relative z-10 flex flex-col items-center cursor-pointer group px-2"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  isSelected
                    ? 'ring-4 ring-cyan-500/30 scale-110 shadow-neon-cyan bg-cyan-500 text-slate-950'
                    : isDetected
                    ? 'bg-emerald-950 border border-emerald-500 text-emerald-400'
                    : 'bg-red-950 border border-red-500 text-red-400'
                }`}
              >
                {step.step_id}
              </div>

              <div className="mt-2 text-center">
                <div className="text-[11px] font-semibold text-slate-200 truncate max-w-[100px]">
                  {step.stage}
                </div>
                <div className="text-[9px] font-mono text-slate-400">
                  {step.technique_id}
                </div>
                <span
                  className={`mt-1 inline-block text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded font-bold ${
                    isDetected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                  }`}
                >
                  {isDetected ? 'Detected' : 'Missed'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Step Card */}
      {steps[activeStep] && (
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                Stage {steps[activeStep].step_id}: {steps[activeStep].tactic}
              </span>
              <h4 className="text-sm font-bold text-slate-100 mt-0.5">
                {steps[activeStep].technique_id} - {steps[activeStep].technique_name}
              </h4>
            </div>

            <div className="text-right">
              <div className="text-xs font-semibold text-slate-300">Target Host</div>
              <div className="text-[11px] font-mono text-slate-400">{steps[activeStep].target_node}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {/* Red Team side */}
            <div className="p-3 rounded-lg bg-red-950/20 border border-red-500/20 space-y-1">
              <div className="text-xs font-semibold text-red-400 flex items-center space-x-1.5">
                <Crosshair className="w-3.5 h-3.5" />
                <span>AI Red Team Decision</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{steps[activeStep].red_team_action}</p>
              <div className="text-[11px] text-slate-400 italic">"Rationale: {steps[activeStep].red_team_rationale}"</div>
            </div>

            {/* Blue Team side */}
            <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 space-y-1">
              <div className="text-xs font-semibold text-emerald-400 flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>AI SOC Blue Team Response</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{steps[activeStep].blue_team_action}</p>
              <div className="flex items-center space-x-4 text-[10px] font-mono text-slate-400 pt-1">
                <span>Confidence: <strong className="text-emerald-400">{steps[activeStep].detection_confidence}%</strong></span>
                <span>Time to Detect: <strong className="text-cyan-400">{steps[activeStep].time_to_detect_sec}s</strong></span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
