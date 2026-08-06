import React, { useState } from 'react';
import { GraduationCap, ExternalLink, ShieldCheck, AlertCircle, BookOpen, Lightbulb } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';

export const LearningModePage: React.FC = () => {
  const { currentSimulation } = useSimulation();

  const lessons = [
    {
      id: 'T1566.001',
      title: 'Spearphishing Attachment (MITRE T1566.001)',
      tactic: 'Initial Access',
      beginner_explanation: 'An attacker emails a target employee with a fake document (like an invoice or resume) that secretly contains malicious computer commands inside macros or embedded scripts.',
      why_it_matters: 'Phishing remains the #1 entry point for cyber attacks globally. A single employee clicking an attachment can compromise the entire company network.',
      best_practices: 'Use email security gateways with SPF/DKIM validation, block Word macros from untrusted internet sources, and run regular security awareness training.',
      official_link: 'https://attack.mitre.org/techniques/T1566/001/'
    },
    {
      id: 'T1110.003',
      title: 'Password Spraying (MITRE T1110.003)',
      tactic: 'Credential Access',
      beginner_explanation: 'Instead of trying 1,000 passwords on 1 account (which locks the account), the attacker tries 1 common password (like "Winter2026!") across 1,000 different user accounts.',
      why_it_matters: 'Bypasses standard account lockout security policies because each account only gets 1 failed attempt.',
      best_practices: 'Require Multi-Factor Authentication (MFA) on all logins, ban weak passwords, and alert on multi-account login failures.',
      official_link: 'https://attack.mitre.org/techniques/T1110/003/'
    },
    {
      id: 'T1190',
      title: 'Exploit Public-Facing Application (MITRE T1190)',
      tactic: 'Initial Access',
      beginner_explanation: 'Adversaries scan public websites and web applications for known software bugs or unpatched security vulnerabilities to gain unauthorized access.',
      why_it_matters: 'Public websites are directly connected to the internet 24/7, making them high-priority targets.',
      best_practices: 'Deploy a Web Application Firewall (WAF), perform regular vulnerability scans, and apply software security patches immediately.',
      official_link: 'https://attack.mitre.org/techniques/T1190/'
    },
    {
      id: 'T1003.001',
      title: 'LSASS Memory Dumping (MITRE T1003.001)',
      tactic: 'Credential Access',
      beginner_explanation: 'Attackers dump the RAM memory of the Windows Local Security Authority (LSASS) process to extract plain text passwords and login hashes stored in memory.',
      why_it_matters: 'Grants attackers valid administrative credentials to move laterally to other servers without needing to crack passwords.',
      best_practices: 'Enable Windows Defender Credential Guard, restrict Administrator privileges, and monitor process memory access to lsass.exe.',
      official_link: 'https://attack.mitre.org/techniques/T1003/001/'
    },
    {
      id: 'T1486',
      title: 'Data Encrypted for Impact - Ransomware (MITRE T1486)',
      tactic: 'Impact',
      beginner_explanation: 'Ransomware locks and encrypts all files on computers and servers so users cannot open them, demanding a ransom payment for the decryption key.',
      why_it_matters: 'Can halt business operations completely, destroy data, and cause severe financial and operational damage.',
      best_practices: 'Maintain automated off-site backups, restrict local admin rights, deploy EDR ransomware protection, and segment networks.',
      official_link: 'https://attack.mitre.org/techniques/T1486/'
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/30 via-slate-900 to-slate-950 space-y-1">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <GraduationCap className="w-5 h-5 text-indigo-400" />
          <span>Cybersecurity Educational Learning Base</span>
        </h2>
        <p className="text-xs text-slate-400">
          Beginner-friendly explanations, tactical importance, defense best practices, and official NIST/MITRE reference documentation.
        </p>
      </div>

      {/* Cards List */}
      <div className="space-y-4">
        {lessons.map((item) => (
          <div key={item.id} className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider">
                  Tactic: {item.tactic}
                </span>
                <h3 className="text-base font-bold text-slate-100 mt-0.5">{item.title}</h3>
              </div>

              <a
                href={item.official_link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-semibold flex items-center space-x-1 transition"
              >
                <span>Official Docs</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Beginner explanation */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-xs font-bold text-cyan-400 flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Beginner Explanation</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.beginner_explanation}</p>
              </div>

              {/* Why it matters */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-xs font-bold text-amber-400 flex items-center space-x-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Why It Matters</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.why_it_matters}</p>
              </div>

              {/* Best Practices */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Prevention Best Practices</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.best_practices}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
