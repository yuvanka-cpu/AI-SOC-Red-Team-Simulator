import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play,
  Zap,
  Sliders,
  CheckCircle,
  Mail,
  Key,
  Globe,
  UserX,
  Lock,
  ArrowRightLeft,
  DownloadCloud,
  TrendingUp
} from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { SimulationData } from '../types';

export const NewSimulationPage: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState('Phishing campaign');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Intermediate');
  const [isLoading, setIsLoading] = useState(false);

  const { setCurrentSimulation, setIsRunning } = useSimulation();
  const navigate = useNavigate();

  const scenarios = [
    { title: 'Phishing campaign', icon: Mail, desc: 'Spearphishing attachment & macro execution targeting HR.' },
    { title: 'Password spraying', icon: Key, desc: 'Brute-force credential access across external O365 / VPN endpoints.' },
    { title: 'Web application attack', icon: Globe, desc: 'SQL Injection, directory traversal & web shell deployment.' },
    { title: 'Insider threat', icon: UserX, desc: 'Unauthorized privilege abuse & credential theft by disgruntled user.' },
    { title: 'Ransomware simulation', icon: Lock, desc: 'Volume shadow copy deletion, elevated execution & AES encryption.' },
    { title: 'Lateral movement', icon: ArrowRightLeft, desc: 'Pass-the-Hash SMB share traversal across domain hosts.' },
    { title: 'Data exfiltration', icon: DownloadCloud, desc: 'Staging & exfiltrating customer PII database over HTTPS/DNS.' },
    { title: 'Privilege escalation', icon: TrendingUp, desc: 'Exploiting local kernel service flaws (PrintNightmare/ZeroLogon).' }
  ];

  const difficulties = [
    { level: 'Beginner', desc: 'Prominent indicators, low obfuscation, 85%+ SOC detection boost.' },
    { level: 'Intermediate', desc: 'Balanced AI attack tactics & standard enterprise SOC alerting rules.' },
    { level: 'Advanced', desc: 'Obfuscated PowerShell, evasive C2 protocols & low-latency execution.' },
    { level: 'Custom', desc: 'Configure custom attack parameters & target subnet targets.' }
  ];

  const handleLaunch = async () => {
    setIsLoading(true);
    setIsRunning(true);

    try {
      const response = await fetch('/api/simulations/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario_type: selectedScenario,
          difficulty: selectedDifficulty
        })
      });

      let data: SimulationData;
      if (response.ok) {
        data = await response.json();
      } else {
        // Fallback mock run
        data = {
          title: `Simulated ${selectedScenario} - ${selectedDifficulty}`,
          scenario_type: selectedScenario,
          difficulty: selectedDifficulty,
          overall_risk_score: 5.8,
          time_to_detect_seconds: 14.5,
          time_to_respond_seconds: 32.0,
          detection_rate_pct: 75.0,
          total_steps: 4,
          detected_steps: 3,
          missed_steps: 1,
          steps: [
            {
              step_id: 1,
              stage: 'Initial Access',
              tactic: 'Initial Access',
              technique_id: 'T1566.001',
              technique_name: 'Spearphishing Attachment',
              red_team_action: 'Sent malicious invoice.docm attachment to HR staff.',
              red_team_rationale: 'Targeting human vector to gain unauthenticated initial access.',
              success_probability: 80,
              is_successful: true,
              blue_team_action: 'Email Gateway SPF/DKIM verification flagged external domain.',
              blue_team_detected: true,
              detection_confidence: 88,
              time_to_detect_sec: 12.0,
              time_to_respond_sec: 25.0,
              target_node: 'workstation-hr.corp.local',
              severity: 'High',
              logs_generated: [],
              learning_notes: {
                beginner_explanation: 'Attacker sends an email with a malicious attached file.',
                why_it_matters: 'Enables initial entry into the internal network.',
                best_practices: 'Use email filtering and user security training.',
                doc_url: 'https://attack.mitre.org/techniques/T1566/001/'
              },
              ai_commentary: 'Red Team launched spearphishing. SOC Email Gateway generated anomaly alert.'
            }
          ],
          network_nodes: [
            { id: 'fw-01', name: 'Perimeter Firewall', type: 'Firewall', status: 'Normal', ip: '10.0.0.1' },
            { id: 'workstation-hr', name: 'HR Workstation', type: 'Workstation', status: 'Isolated', ip: '10.0.2.105' }
          ],
          mitre_summary: [
            { technique_id: 'T1566.001', technique_name: 'Spearphishing Attachment', tactic: 'Initial Access', description: 'Malicious attachment', detection_status: 'Detected' }
          ],
          logs: []
        };
      }

      setCurrentSimulation(data);
      setIsLoading(false);
      navigate('/red-team');
    } catch (err) {
      console.error(err);
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-1">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <Zap className="w-5 h-5 text-cyan-400" />
          <span>New AI Cybersecurity Simulation Configuration</span>
        </h2>
        <p className="text-xs text-slate-400">
          Configure AI Red Team attack vectors, SOC defense difficulty rules, and target environment bounds.
        </p>
      </div>

      {/* 1. Difficulty Selection */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <span>Step 1: Select Simulation Difficulty</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {difficulties.map((d) => {
            const isSelected = selectedDifficulty === d.level;
            return (
              <div
                key={d.level}
                onClick={() => setSelectedDifficulty(d.level)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500/15 border-cyan-500 text-slate-100 shadow-neon-cyan'
                    : 'bg-cyber-card/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-xs text-slate-100">{d.level}</span>
                  {isSelected && <CheckCircle className="w-4 h-4 text-cyan-400" />}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{d.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Scenario Selection */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
          <Play className="w-4 h-4 text-cyan-400" />
          <span>Step 2: Choose Attack & Defense Scenario</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {scenarios.map((s) => {
            const Icon = s.icon;
            const isSelected = selectedScenario === s.title;
            return (
              <div
                key={s.title}
                onClick={() => setSelectedScenario(s.title)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-cyan-500/15 border-cyan-500 text-slate-100 shadow-neon-cyan scale-[1.02]'
                    : 'bg-cyber-card/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="space-y-2">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 w-fit text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-xs text-slate-100">{s.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
                {isSelected && (
                  <div className="mt-3 text-[10px] font-bold text-cyan-400 uppercase tracking-wider flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3" />
                    <span>Selected</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Launch Action */}
      <div className="pt-4 flex justify-end">
        <button
          onClick={handleLaunch}
          disabled={isLoading}
          className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-extrabold text-sm transition-all shadow-neon-cyan flex items-center space-x-2 disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>{isLoading ? 'Synthesizing Simulation Telemetry...' : 'Start AI Simulation Match'}</span>
        </button>
      </div>
    </div>
  );
};
