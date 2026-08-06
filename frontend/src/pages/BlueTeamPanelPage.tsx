import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Lock, Clock, Activity, AlertTriangle, Eye, CheckCircle2 } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { LiveLogViewer } from '../components/LiveLogViewer';

export const BlueTeamPanelPage: React.FC = () => {
  const { currentSimulation } = useSimulation();

  const steps = currentSimulation?.steps || [
    {
      step_id: 1,
      stage: 'Initial Access',
      tactic: 'Initial Access',
      technique_id: 'T1566.001',
      technique_name: 'Spearphishing Attachment',
      red_team_action: 'Sent macro payload in email.',
      red_team_rationale: 'Initial foothold attempt.',
      success_probability: 80,
      is_successful: true,
      blue_team_action: 'Email Gateway SPF/DKIM alert & automated mailbox quarantine.',
      blue_team_detected: true,
      detection_confidence: 88,
      time_to_detect_sec: 12.0,
      time_to_respond_sec: 25.0,
      target_node: 'workstation-hr.corp.local',
      severity: 'High',
      logs_generated: [],
      learning_notes: {
        beginner_explanation: 'Defender identifies spearphishing attempt.',
        why_it_matters: 'Prevents initial foothold.',
        best_practices: 'Quarantine email attachments.',
        doc_url: 'https://attack.mitre.org/'
      },
      ai_commentary: 'SOC AI detected anomaly.'
    }
  ];

  const logs = currentSimulation?.logs || [
    {
      timestamp: new Date().toISOString(),
      log_type: 'Auth',
      source: 'dc01.corp.local',
      event_id: 4625,
      severity: 'High',
      message: 'Failed login attempt on account j.doe from workstation-hr.corp.local'
    },
    {
      timestamp: new Date().toISOString(),
      log_type: 'Endpoint',
      source: 'workstation-hr.corp.local',
      event_id: 4688,
      severity: 'Critical',
      message: 'Process creation: powershell.exe -EncodedCommand Q2xlYXI='
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Title Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/30 via-slate-900 to-slate-950 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4 animate-pulse" />
            <span>AI SOC Defense & Incident Response Center</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-100 mt-1">
            AI Blue Team Defender Panel
          </h2>
          <p className="text-xs text-slate-400">
            Real-time SIEM log monitoring, IOC detection, automated playbook response, and host isolation controls.
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-center font-mono">
            <div className="text-[10px] text-slate-400 uppercase">Detection Rate</div>
            <div className="text-xl font-extrabold text-emerald-400">
              {currentSimulation?.detection_rate_pct || 75.0}%
            </div>
          </div>

          <div className="text-center font-mono pl-4 border-l border-slate-800">
            <div className="text-[10px] text-slate-400 uppercase">Avg Response Time</div>
            <div className="text-xl font-extrabold text-cyan-400">
              {currentSimulation?.time_to_respond_seconds || 28.5}s
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <div className="flex justify-between items-center text-slate-400 text-xs font-semibold">
            <span>Detection Confidence</span>
            <Eye className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-100 font-mono">88.5%</div>
          <div className="text-[10px] text-emerald-400 font-mono">High sensor certainty</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <div className="flex justify-between items-center text-slate-400 text-xs font-semibold">
            <span>Time to Detect (TTD)</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-100 font-mono">
            {currentSimulation?.time_to_detect_seconds || 12.0}s
          </div>
          <div className="text-[10px] text-slate-400 font-mono">Real-time SIEM alerts</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <div className="flex justify-between items-center text-slate-400 text-xs font-semibold">
            <span>Time to Contain (TTR)</span>
            <Lock className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono">
            {currentSimulation?.time_to_respond_seconds || 25.0}s
          </div>
          <div className="text-[10px] text-emerald-400 font-mono">Automated playbook</div>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <div className="flex justify-between items-center text-slate-400 text-xs font-semibold">
            <span>Missed Detections</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-extrabold text-red-400 font-mono">
            {currentSimulation?.missed_steps || 1}
          </div>
          <div className="text-[10px] text-red-400 font-mono">Requires rule tuning</div>
        </div>
      </div>

      {/* Defender Actions Table */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>SOC Defender Actions & Containment Playbooks</span>
        </h3>

        <div className="space-y-3">
          {steps.map((step) => (
            <div
              key={step.step_id}
              className={`p-4 rounded-xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                step.blue_team_detected
                  ? 'bg-emerald-950/20 border-emerald-500/30'
                  : 'bg-red-950/20 border-red-500/30'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-cyan-400 font-bold">
                    Step {step.step_id}
                  </span>
                  <span className="font-bold text-xs text-slate-100">{step.technique_name}</span>
                  <span className="text-[10px] text-slate-400 font-mono">({step.target_node})</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{step.blue_team_action}</p>
              </div>

              <div className="flex items-center space-x-4 shrink-0 font-mono text-xs">
                <div className="text-right">
                  <div className="text-[10px] text-slate-400">Confidence</div>
                  <div className="font-bold text-emerald-400">{step.detection_confidence}%</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-400">Detect Time</div>
                  <div className="font-bold text-cyan-400">{step.time_to_detect_sec}s</div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded font-bold uppercase text-[10px] ${
                    step.blue_team_detected
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-red-500/20 text-red-300 border border-red-500/30'
                  }`}
                >
                  {step.blue_team_detected ? 'CONTAINED' : 'MISSED'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Log Viewer */}
      <LiveLogViewer logs={logs} />
    </div>
  );
};
