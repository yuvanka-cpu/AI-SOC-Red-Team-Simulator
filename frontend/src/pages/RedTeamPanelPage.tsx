import React, { useState } from 'react';
import { Crosshair, Target, CheckCircle2, XCircle, ExternalLink, Cpu, AlertTriangle } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { AiCommentary } from '../components/AiCommentary';
import { ReplayPlayer } from '../components/ReplayPlayer';

export const RedTeamPanelPage: React.FC = () => {
  const { currentSimulation } = useSimulation();
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = currentSimulation?.steps || [
    {
      step_id: 1,
      stage: 'Initial Access',
      tactic: 'Initial Access',
      technique_id: 'T1566.001',
      technique_name: 'Spearphishing Attachment',
      red_team_action: 'OSINT scraping of corporate directory & crafting spearphishing payload disguised as HR invoice.',
      red_team_rationale: 'Targeting HR personnel yields initial foothold without triggering endpoint network alarms.',
      success_probability: 85,
      is_successful: true,
      blue_team_action: 'Email gateway anti-spoofing check & SPF/DKIM validation alert.',
      blue_team_detected: true,
      detection_confidence: 70,
      time_to_detect_sec: 12.0,
      time_to_respond_sec: 25.0,
      target_node: 'workstation-hr.corp.local',
      severity: 'High',
      logs_generated: [],
      learning_notes: {
        beginner_explanation: 'Attacker sends a deceptive email attachment to open a backdoor.',
        why_it_matters: 'Phishing remains the #1 initial access vector worldwide.',
        best_practices: 'Deploy email sandboxing and SPF/DKIM verification.',
        doc_url: 'https://attack.mitre.org/techniques/T1566/001/'
      },
      ai_commentary: 'Red Team AI evaluated high target value and chose spearphishing attachment due to lack of MFA.'
    }
  ];

  const current = steps[activeStep] || steps[0];

  return (
    <div className="space-y-6">
      {/* Top Title Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-red-500/30 bg-gradient-to-r from-red-950/30 via-slate-900 to-slate-950 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-red-400 font-bold text-xs uppercase tracking-widest">
            <Crosshair className="w-4 h-4 animate-spin" />
            <span>AI Adversary Simulation Center</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-100 mt-1">
            AI Red Team Operations & Decisions
          </h2>
          <p className="text-xs text-slate-400">
            Autonomous decision-making engine evaluating target vulnerabilities, probability of success, and MITRE ATT&CK techniques.
          </p>
        </div>

        <div className="flex items-center space-x-3 font-mono text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300">
            Scenario: {currentSimulation?.scenario_type || 'Phishing campaign'}
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-slate-800 text-cyan-400">
            {currentSimulation?.difficulty || 'Intermediate'} Mode
          </div>
        </div>
      </div>

      {/* AI Commentary Bar */}
      <AiCommentary commentary={current.ai_commentary} />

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

      {/* Main Grid: Steps List & Active Decision Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Kill Chain Steps */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
            Red Team Kill Chain Stages
          </h3>

          <div className="space-y-2">
            {steps.map((step, idx) => {
              const isSelected = activeStep === idx;
              return (
                <div
                  key={step.step_id}
                  onClick={() => setActiveStep(idx)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-red-500/15 border-red-500 text-slate-100 shadow-neon-red'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-mono text-red-400 font-bold uppercase">
                      Stage {step.step_id}: {step.tactic}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      Prob: {step.success_probability}%
                    </span>
                  </div>
                  <div className="font-bold text-xs text-slate-200">{step.technique_id} - {step.technique_name}</div>
                  <div className="text-[11px] text-slate-400 truncate mt-1">{step.target_node}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Detailed Decision Inspector */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs font-mono text-cyan-400 uppercase font-bold">
                  Technique Spec: {current.technique_id}
                </div>
                <h3 className="text-lg font-bold text-slate-100">{current.technique_name}</h3>
                <div className="text-xs text-slate-400 mt-0.5">Targeted Host: <span className="font-mono text-slate-200">{current.target_node}</span></div>
              </div>

              <div className="text-right">
                <div className="text-xs font-bold text-slate-400">Probability of Success</div>
                <div className="text-2xl font-extrabold text-red-400 font-mono">{current.success_probability}%</div>
              </div>
            </div>

            {/* Red Action Breakdown */}
            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase mb-1">Simulated Attacker Command / Action</h4>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-red-300">
                  {current.red_team_action}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase mb-1">AI Attacker Decision Rationale</h4>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 leading-relaxed italic">
                  "{current.red_team_rationale}"
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-slate-400">Tactical Vector</span>
                  <div className="text-xs font-bold text-slate-200 mt-1">{current.tactic}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-slate-400">Execution Outcome</span>
                  <div className={`text-xs font-bold mt-1 flex items-center space-x-1 ${current.reached === false ? 'text-slate-400' : current.is_successful ? 'text-red-400' : 'text-emerald-400'}`}>
                    {current.is_successful ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    <span>{current.reached === false ? 'Not reached' : !current.is_successful ? 'Attack Failed' : current.is_contained ? 'Succeeded, then isolated' : 'Attack Succeeded'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
