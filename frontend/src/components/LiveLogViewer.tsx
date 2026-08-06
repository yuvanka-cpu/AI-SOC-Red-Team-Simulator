import React, { useState } from 'react';
import { LogEntry } from '../types';
import { Terminal, Search, Filter, Pause, Play, Download, RefreshCw } from 'lucide-react';

interface LiveLogViewerProps {
  logs: LogEntry[];
}

export const LiveLogViewer: React.FC<LiveLogViewerProps> = ({ logs }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [isPaused, setIsPaused] = useState(false);

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.source.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'All' || log.severity === severityFilter;
    const matchesType = typeFilter === 'All' || log.log_type === typeFilter;
    return matchesSearch && matchesSeverity && matchesType;
  });

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-400 font-bold';
      case 'High': return 'text-orange-400 font-semibold';
      case 'Medium': return 'text-amber-400';
      default: return 'text-cyan-400';
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
      {/* Console Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-emerald-400 animate-pulse" />
          <h3 className="text-sm font-bold text-slate-200">Simulated SIEM Telemetry & Live Logs</h3>
          <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono text-[10px]">
            {filteredLogs.length} Events
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              isPaused ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
            }`}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isPaused ? 'Resume Stream' : 'Live Stream'}</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs">
        {/* Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search IP, host, or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Severity */}
        <div>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="All">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Info">Info</option>
          </select>
        </div>

        {/* Log Type */}
        <div>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="All">All Log Sources</option>
            <option value="Endpoint">Endpoint / Sysmon</option>
            <option value="Firewall">Firewall / NetFlow</option>
            <option value="Auth">Auth / Active Directory</option>
            <option value="DNS">DNS Server</option>
          </select>
        </div>
      </div>

      {/* Terminal View */}
      <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 font-mono text-xs max-h-[400px] overflow-y-auto space-y-2">
        {filteredLogs.length === 0 ? (
          <div className="text-slate-500 text-center py-8">No simulated log events match filter criteria.</div>
        ) : (
          filteredLogs.map((log, idx) => (
            <div key={idx} className="flex items-start space-x-3 hover:bg-slate-900/60 p-1.5 rounded transition">
              <span className="text-slate-500 text-[10px] select-none whitespace-nowrap">{log.timestamp.slice(11, 19)}</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[9px] font-bold text-slate-400 uppercase">{log.log_type}</span>
              <span className={`text-[10px] ${getSeverityBadge(log.severity)}`}>[{log.severity}]</span>
              <span className="text-slate-400 text-[11px] font-semibold">{log.source}:</span>
              <span className="text-slate-200 text-[11px] flex-1 break-all">{log.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
