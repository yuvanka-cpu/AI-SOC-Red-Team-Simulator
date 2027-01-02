import React, { useState } from 'react';
import { MitreItem } from '../types';
import { Grid, ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react';

interface MitreMatrixProps {
  mitreItems: MitreItem[];
}

export const MitreMatrix: React.FC<MitreMatrixProps> = ({ mitreItems }) => {
  const [filterStatus, setFilterStatus] = useState<'All' | 'Detected' | 'Missed'>('All');

  const filteredItems = mitreItems.filter(item =>
    filterStatus === 'All' ? true : item.detection_status === filterStatus
  );

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
            <Grid className="w-4 h-4 text-cyan-400" />
            <span>MITRE ATT&CK Framework Mapping Matrix</span>
          </h3>
          <p className="text-[11px] text-slate-400">Simulated techniques mapped against adversary tactics</p>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          {(['All', 'Detected', 'Missed'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1 rounded-lg font-semibold transition ${
                filterStatus === status
                  ? 'bg-cyan-500 text-slate-950 shadow-neon-cyan'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredItems.map((item, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl border transition-all ${
              item.detection_status === 'Not reached'
                ? 'bg-slate-900/40 border-slate-800'
                : item.detection_status === 'Detected'
                ? 'bg-emerald-950/20 border-emerald-500/30'
                : 'bg-red-950/20 border-red-500/30'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono font-bold text-cyan-400">
                {item.technique_id}
              </span>
              <span
                className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded flex items-center space-x-1 ${
                  item.detection_status === 'Not reached'
                    ? 'bg-slate-700/40 text-slate-400'
                    : item.detection_status === 'Detected'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-red-500/20 text-red-300'
                }`}
              >
                {item.detection_status === 'Detected' ? (
                  <ShieldCheck className="w-3 h-3" />
                ) : (
                  <AlertCircle className="w-3 h-3" />
                )}
                <span>{item.detection_status}</span>
              </span>
            </div>

            <h4 className="font-bold text-xs text-slate-100 mb-1">{item.technique_name}</h4>
            <div className="text-[10px] uppercase tracking-wider font-mono text-slate-400 mb-2">
              Tactic: {item.tactic}
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
              {item.description}
            </p>

            <a
              href={`https://attack.mitre.org/techniques/${item.technique_id.replace('.', '/')}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center space-x-1 text-[10px] font-semibold text-cyan-400 hover:underline"
            >
              <span>View Official MITRE Spec</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
