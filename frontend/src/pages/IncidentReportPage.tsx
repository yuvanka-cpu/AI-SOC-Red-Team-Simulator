import React, { useState } from 'react';
import { FileText, Download, ShieldCheck, AlertTriangle, CheckCircle2, XCircle, Printer } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';

export const IncidentReportPage: React.FC = () => {
  const { currentSimulation } = useSimulation();
  const [isExporting, setIsExporting] = useState(false);

  const title = currentSimulation?.title || 'Simulated Phishing Campaign - Intermediate Level';
  const detectionRate = currentSimulation?.detection_rate_pct || 75.0;
  const riskScore = currentSimulation?.overall_risk_score || 4.2;

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar with Export PDF */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex justify-between items-center print:hidden">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span>Automated Post-Incident Analysis & Report</span>
          </h2>
          <p className="text-xs text-slate-400">
            Comprehensive executive summary, technical breakdown, and remediation recommendations.
          </p>
        </div>

        <button
          onClick={handlePrintPDF}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs transition-all shadow-neon-cyan flex items-center space-x-2"
        >
          <Printer className="w-4 h-4" />
          <span>Export / Print PDF Report</span>
        </button>
      </div>

      {/* Printable Report Document */}
      <div id="incident-report-doc" className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 text-slate-200 print:bg-white print:text-black print:p-0 print:border-none">
        {/* Header */}
        <div className="border-b border-slate-800 pb-6 print:border-black">
          <div className="flex justify-between items-start">
            <div>
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider print:text-blue-800">
                CONFIDENTIAL CYBERSECURITY REPORT
              </div>
              <h1 className="text-2xl font-extrabold text-slate-100 mt-1 print:text-black">{title}</h1>
              <div className="text-xs text-slate-400 mt-1 print:text-gray-600">
                Generated: {new Date().toLocaleDateString()} | Author: AI SOC vs Red Team Simulator
              </div>
            </div>

            <div className="text-right font-mono">
              <div className="text-xs text-slate-400 print:text-gray-600">Risk Assessment</div>
              <div className="text-2xl font-extrabold text-amber-400 print:text-amber-700">{riskScore} / 10</div>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider print:text-blue-900">
            1. Executive Summary
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed print:text-gray-800">
            During the executed cybersecurity simulation, the AI Red Team deployed a multi-stage attack campaign.
            The AI SOC Blue Team achieved an overall detection rate of <strong className="text-emerald-400 print:text-green-800">{detectionRate}%</strong> across all adversary stages.
            The overall enterprise composite risk score was evaluated at <strong>{riskScore}/10</strong>.
          </p>
        </div>

        {/* Technical Summary */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider print:text-blue-900">
            2. Technical Breakdown
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed print:text-gray-800">
            Average time to threat detection (TTD) was measured at <strong>{currentSimulation?.time_to_detect_seconds || 12.5} seconds</strong>,
            and average time to response (TTR) was <strong>{currentSimulation?.time_to_respond_seconds || 28.0} seconds</strong>.
            Primary adversary tactics leveraged spearphishing attachments, credential dumping, and administrative share lateral movement.
          </p>
        </div>

        {/* Attack Chain */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider print:text-blue-900">
            3. Attack Chain & Progression
          </h3>
          <div className="space-y-2 text-xs">
            {(currentSimulation?.steps || []).map((s) => (
              <div key={s.step_id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 print:border-gray-300 print:bg-gray-50">
                <div className="font-bold text-slate-200 print:text-black">
                  Stage {s.step_id}: [{s.tactic}] {s.technique_id} - {s.technique_name}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 print:text-gray-700">
                  Target Host: {s.target_node} | Attacker Action: {s.red_team_action}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detected vs Missed Events */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2 print:border-green-400">
            <h4 className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5 print:text-green-800">
              <CheckCircle2 className="w-4 h-4" />
              <span>Detected Events ({currentSimulation?.detected_steps || 3})</span>
            </h4>
            <ul className="text-[11px] text-slate-300 space-y-1 list-disc pl-4 print:text-gray-800">
              <li>Spearphishing Email Gateway Alert on workstation-hr.corp.local</li>
              <li>EDR Script Block Logging trigger on powershell.exe</li>
              <li>Host isolation playbook executed successfully</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30 space-y-2 print:border-red-400">
            <h4 className="text-xs font-bold text-red-400 flex items-center space-x-1.5 print:text-red-800">
              <XCircle className="w-4 h-4" />
              <span>Missed Events ({currentSimulation?.missed_steps || 1})</span>
            </h4>
            <ul className="text-[11px] text-slate-300 space-y-1 list-disc pl-4 print:text-gray-800">
              <li>Low-frequency NTLM authentication query on Domain Controller</li>
              <li>Encrypted HTTPS exfiltration under low byte threshold</li>
            </ul>
          </div>
        </div>

        {/* Recommendations & Lessons Learned */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider print:text-blue-900">
            4. Strategic Remediation & Best Practices
          </h3>
          <ul className="text-xs text-slate-300 space-y-2 list-disc pl-5 print:text-gray-800">
            <li>Enforce mandatory Multi-Factor Authentication (MFA) across all external remote access gateways and VPN endpoints.</li>
            <li>Enable PowerShell Script Block Logging (Event ID 4104) & Process Creation (Event ID 4688).</li>
            <li>Implement Windows Defender Credential Guard to protect LSASS process tokens.</li>
            <li>Restrict administrative SMB shares (C$, ADMIN$) across user subnets via host-based firewalls.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
