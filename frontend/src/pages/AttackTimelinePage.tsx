import React, { useState } from 'react';
import { GitCommit, Play, RotateCcw, ShieldCheck, Crosshair } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { AttackTimeline } from '../components/AttackTimeline';
import { ReplayPlayer } from '../components/ReplayPlayer';

export const AttackTimelinePage: React.FC = () => {
  const { currentSimulation } = useSimulation();
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = currentSimulation?.steps || [
    {
      step_id: 1,
      stage: 'Reconnaissance',
      tactic: 'Reconnaissance',
      technique_id: 'T1566.001',
      technique_name: 'Spearphishing Attachment',
      red_team_action: 'OSINT reconnaissance & email harvesting.',
      red_team_rationale: 'Target high-value employees.',
      success_probability: 85,
      is_successful: true,
      blue_team_action: 'Mail Gateway SPF check.',
      blue_team_detected: true,
      detection_confidence: 70,
      time_to_detect_sec: 5.0,
      time_to_respond_sec: 15.0,
      target_node: 'workstation-hr.corp.local',
      severity: 'Medium',
      logs_generated: [],
      learning_notes: {
        beginner_explanation: 'Attacker scans for target email addresses.',
        why_it_matters: 'Prepares the attack campaign.',
        best_practices: 'Limit public email exposure.',
        doc_url: 'https://attack.mitre.org/'
      },
      ai_commentary: 'Initial recon completed.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <GitCommit className="w-5 h-5 text-cyan-400" />
            <span>Attack Chain Progression & Timeline Visualization</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Step-by-step visual lifecycle from initial adversary reconnaissance to SOC recovery.
          </p>
        </div>
      </div>

      {/* Replay Controls */}
      <ReplayPlayer
        currentStep={activeStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onNext={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
        onPrev={() => setActiveStep(prev => Math.max(0, prev - 1))}
        onReset={() => setActiveStep(0)}
      />

      {/* Interactive Timeline */}
      <AttackTimeline
        steps={steps}
        activeStep={activeStep}
        onSelectStep={(idx) => setActiveStep(idx)}
      />
    </div>
  );
};
