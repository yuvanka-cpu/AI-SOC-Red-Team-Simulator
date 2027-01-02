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
import { useAuth } from '../context/AuthContext';

export const NewSimulationPage: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState('Phishing campaign');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Intermediate');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { token, logout } = useAuth();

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
    if (!token) {
      navigate('/login');
      return;
    }
    setIsLoading(true);
    setIsRunning(true);
    setError('');

    try {
      const response = await fetch('/api/simulations/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          scenario_type: selectedScenario,
          difficulty: selectedDifficulty
        })
      });

      if (response.status === 401) {
        logout();
        navigate('/login');
        return;
      }
      if (!response.ok) throw new Error(`The backend answered ${response.status}.`);

      setCurrentSimulation(await response.json());
      navigate('/red-team');
    } catch (failure) {
      console.error(failure);
      setError('The simulation did not run. Check that the backend is running on port 8000.');
    } finally {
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

      {error && <p role="alert" className="text-xs text-red-400 text-right">{error}</p>}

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
