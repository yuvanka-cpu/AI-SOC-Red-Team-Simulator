import React from 'react';
import { Trophy, ShieldCheck, Clock, Award, Medal } from 'lucide-react';
import { LeaderboardEntry } from '../types';

export const LeaderboardPage: React.FC = () => {
  const leaderboardData: LeaderboardEntry[] = [
    {
      rank: 1,
      id: 101,
      user_name: 'Analyst_CyberGuard',
      scenario_type: 'Ransomware simulation',
      difficulty: 'Advanced',
      detection_rate_pct: 95.0,
      overall_risk_score: 2.1,
      time_to_respond_seconds: 14.2,
      created_at: new Date().toISOString()
    },
    {
      rank: 2,
      id: 102,
      user_name: 'SOC_Lead_Alpha',
      scenario_type: 'Phishing campaign',
      difficulty: 'Intermediate',
      detection_rate_pct: 90.0,
      overall_risk_score: 3.0,
      time_to_respond_seconds: 18.5,
      created_at: new Date().toISOString()
    },
    {
      rank: 3,
      id: 103,
      user_name: 'ThreatHunter_99',
      scenario_type: 'Password spraying',
      difficulty: 'Advanced',
      detection_rate_pct: 88.0,
      overall_risk_score: 3.4,
      time_to_respond_seconds: 22.0,
      created_at: new Date().toISOString()
    },
    {
      rank: 4,
      id: 104,
      user_name: 'Analyst_Jane',
      scenario_type: 'Web application attack',
      difficulty: 'Intermediate',
      detection_rate_pct: 85.0,
      overall_risk_score: 3.9,
      time_to_respond_seconds: 24.8,
      created_at: new Date().toISOString()
    },
    {
      rank: 5,
      id: 105,
      user_name: 'SecOps_Pro',
      scenario_type: 'Data exfiltration',
      difficulty: 'Beginner',
      detection_rate_pct: 80.0,
      overall_risk_score: 4.2,
      time_to_respond_seconds: 29.1,
      created_at: new Date().toISOString()
    }
  ];

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1: return <Medal className="w-5 h-5 text-amber-400" />;
      case 2: return <Medal className="w-5 h-5 text-slate-300" />;
      case 3: return <Medal className="w-5 h-5 text-amber-600" />;
      default: return <span className="font-mono font-bold text-slate-400">#{rank}</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-1">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          <span>SOC Analyst Leaderboard & Hall of Fame</span>
        </h2>
        <p className="text-xs text-slate-400">
          Rankings based on highest threat detection rate, fastest containment response, and lowest risk posture.
        </p>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-400 font-mono uppercase text-[10px]">
              <th className="p-4">Rank</th>
              <th className="p-4">SOC Analyst</th>
              <th className="p-4">Scenario</th>
              <th className="p-4">Difficulty</th>
              <th className="p-4">Detection Rate</th>
              <th className="p-4">Response Time</th>
              <th className="p-4">Risk Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {leaderboardData.map((row) => (
              <tr key={row.id} className="hover:bg-slate-900/40 transition">
                <td className="p-4 font-bold flex items-center space-x-1">{getRankBadge(row.rank)}</td>
                <td className="p-4 font-semibold text-slate-100">{row.user_name}</td>
                <td className="p-4 text-slate-300">{row.scenario_type}</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-400 font-mono text-[10px]">
                    {row.difficulty}
                  </span>
                </td>
                <td className="p-4 font-mono font-bold text-emerald-400">{row.detection_rate_pct}%</td>
                <td className="p-4 font-mono text-cyan-400">{row.time_to_respond_seconds}s</td>
                <td className="p-4 font-mono font-bold text-amber-400">{row.overall_risk_score} / 10</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
