import React from 'react';
import { Terminal } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { LiveLogViewer } from '../components/LiveLogViewer';

export const LiveLogsPage: React.FC = () => {
  const { currentSimulation } = useSimulation();

  const logs = currentSimulation?.logs || [
    {
      timestamp: new Date().toISOString(),
      log_type: 'Endpoint',
      source: 'workstation-hr.corp.local',
      event_id: 4688,
      severity: 'High',
      message: 'Process Created: cmd.exe /c powershell.exe -NOP -W Hidden'
    },
    {
      timestamp: new Date().toISOString(),
      log_type: 'Firewall',
      source: 'fw-edge-01.corp.internal',
      event_id: 1002,
      severity: 'Critical',
      message: 'SRC=192.168.1.105 DST=198.51.100.44 PROTO=TCP SPT=49152 DPT=443 ACTION=DENIED'
    },
    {
      timestamp: new Date().toISOString(),
      log_type: 'DNS',
      source: 'dns01.corp.local',
      event_id: 3001,
      severity: 'Medium',
      message: 'DNS Query: malicious-c2-domain.com | QueryType: A | Client: 10.0.2.105'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-1">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-emerald-400" />
          <span>SIEM Centralized Log Console</span>
        </h2>
        <p className="text-xs text-slate-400">
          Filter, search, and inspect synthetic raw telemetry from endpoints, firewalls, DNS servers, and auth services.
        </p>
      </div>

      <LiveLogViewer logs={logs} />
    </div>
  );
};
