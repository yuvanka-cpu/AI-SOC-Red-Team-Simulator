import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  PlayCircle,
  Crosshair,
  ShieldCheck,
  GitCommit,
  Grid,
  Terminal,
  FileText,
  GraduationCap,
  Trophy
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/new-simulation', label: 'New Simulation', icon: PlayCircle },
    { to: '/red-team', label: 'AI Red Team Panel', icon: Crosshair },
    { to: '/blue-team', label: 'AI SOC Panel', icon: ShieldCheck },
    { to: '/timeline', label: 'Attack Timeline', icon: GitCommit },
    { to: '/mitre-attack', label: 'MITRE ATT&CK', icon: Grid },
    { to: '/live-logs', label: 'Live Logs', icon: Terminal },
    { to: '/incident-report', label: 'Incident Report', icon: FileText },
    { to: '/learning-mode', label: 'Learning Mode', icon: GraduationCap },
    { to: '/leaderboard', label: 'Leaderboard', icon: Trophy }
  ];

  return (
    <aside className="w-64 bg-cyber-card/60 backdrop-blur-md border-r border-slate-800 hidden md:flex flex-col justify-between p-4 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
          Navigation Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 text-cyan-400 border border-cyan-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Safety Notice Box */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] space-y-1 text-slate-400">
        <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>100% Safe Sandbox</span>
        </div>
        <p className="text-[10px] leading-relaxed text-slate-500">
          All events, telemetry, and attacks are synthetic and isolated for educational learning.
        </p>
      </div>
    </aside>
  );
};
