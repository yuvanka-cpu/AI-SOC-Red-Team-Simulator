import React, { useState } from 'react';
import { FileText, Download, ShieldCheck, AlertTriangle, CheckCircle2, XCircle, Printer } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';

export const IncidentReportPage: React.FC = () => {
  const { currentSimulation } = useSimulation();
  const [isExporting, setIsExporting] = useState(false);

  const handlePrintPDF = () => {
    window.print();
  };

  if (!currentSimulation) {
    return <p className="text-sm text-slate-400 text-center">Run a simulation first to see its report.</p>;
  }

  const { title, steps, detection_rate_pct: detectionRate, overall_risk_score: riskScore } = currentSimulation;
  const ran = steps.filter((s) => s.reached !== false);
  const detected = ran.filter((s) => s.blue_team_detected);
  const missed = ran.filter((s) => !s.blue_team_detected);
  const tactics = [...new Set(steps.map((s) => s.tactic))].join(', ');
  const practices = [...new Set(steps.map((s) => s.learning_notes.best_practices))];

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
            Average time to threat detection (TTD) was measured at <strong>{currentSimulation.time_to_detect_seconds} seconds</strong>,
            and average time to response (TTR) was <strong>{currentSimulation.time_to_respond_seconds} seconds</strong>.
            Adversary tactics in this run: {tactics}.
          </p>
        </div>

        {/* Attack Chain */}
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider print:text-blue-900">
            3. Attack Chain & Progression
          </h3>
          <div className="space-y-2 text-xs">
            {steps.map((s) => (
              <div key={s.step_id} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 print:border-gray-300 print:bg-gray-50">
                <div className="font-bold text-slate-200 print:text-black">
                  Stage {s.step_id}: [{s.tactic}] {s.technique_id} - {s.technique_name}{s.reached === false && ' (not reached)'}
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
              <span>Detected Events ({detected.length})</span>
            </h4>
            <ul className="text-[11px] text-slate-300 space-y-1 list-disc pl-4 print:text-gray-800">
              {detected.map((s) => <li key={s.step_id}>{s.technique_name} on {s.target_node}</li>)}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30 space-y-2 print:border-red-400">
            <h4 className="text-xs font-bold text-red-400 flex items-center space-x-1.5 print:text-red-800">
              <XCircle className="w-4 h-4" />
              <span>Missed Events ({missed.length})</span>
            </h4>
            <ul className="text-[11px] text-slate-300 space-y-1 list-disc pl-4 print:text-gray-800">
              {missed.map((s) => <li key={s.step_id}>{s.technique_name} on {s.target_node}</li>)}
            </ul>
          </div>
        </div>

        {/* Recommendations & Lessons Learned */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider print:text-blue-900">
            4. Strategic Remediation & Best Practices
          </h3>
          <ul className="text-xs text-slate-300 space-y-2 list-disc pl-5 print:text-gray-800">
            {practices.map((practice) => <li key={practice}>{practice}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};
