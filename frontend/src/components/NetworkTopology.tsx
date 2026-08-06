import React, { useState } from 'react';
import { NetworkNode } from '../types';
import { Shield, Server, Laptop, Database, Lock, AlertTriangle, Radio } from 'lucide-react';

interface NetworkTopologyProps {
  nodes: NetworkNode[];
}

export const NetworkTopology: React.FC<NetworkTopologyProps> = ({ nodes }) => {
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);

  const getStatusBadge = (status: NetworkNode['status']) => {
    switch (status) {
      case 'Compromised':
        return { bg: 'bg-red-500/20 border-red-500/50 text-red-400', icon: AlertTriangle, ping: 'bg-red-500' };
      case 'Isolated':
        return { bg: 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400', icon: Lock, ping: 'bg-cyan-500' };
      case 'Targeted':
        return { bg: 'bg-amber-500/20 border-amber-500/50 text-amber-400', icon: Radio, ping: 'bg-amber-500' };
      default:
        return { bg: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400', icon: Shield, ping: 'bg-emerald-500' };
    }
  };

  const getNodeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'firewall': return Shield;
      case 'server': return Server;
      case 'domain controller': return Server;
      case 'database': return Database;
      default: return Laptop;
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl relative overflow-hidden border border-slate-800">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-200 flex items-center space-x-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Interactive Enterprise Network Topology</span>
          </h3>
          <p className="text-[11px] text-slate-400">Real-time status of perimeter and internal network infrastructure</p>
        </div>
        
        {/* Legend */}
        <div className="flex items-center space-x-3 text-[10px] font-mono">
          <div className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span><span>Normal</span></div>
          <div className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span><span>Targeted</span></div>
          <div className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-red-500"></span><span>Compromised</span></div>
          <div className="flex items-center space-x-1"><span className="w-2 h-2 rounded-full bg-cyan-500"></span><span>Isolated</span></div>
        </div>
      </div>

      {/* Topology Nodes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 relative my-4">
        {nodes.map((node) => {
          const statusStyle = getStatusBadge(node.status);
          const NodeIcon = getNodeIcon(node.type);
          const StatusIcon = statusStyle.icon;

          return (
            <div
              key={node.id}
              onClick={() => setSelectedNode(node)}
              className={`p-4 rounded-xl border transition-all cursor-pointer hover:scale-105 ${statusStyle.bg} relative group`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-200">
                  <NodeIcon className="w-5 h-5" />
                </div>
                <div className="flex items-center space-x-1">
                  <span className={`w-2 h-2 rounded-full ${statusStyle.ping} animate-ping`}></span>
                  <StatusIcon className="w-4 h-4" />
                </div>
              </div>
              <div className="font-semibold text-xs text-slate-100 truncate">{node.name}</div>
              <div className="text-[10px] font-mono text-slate-400 mt-1">IP: {node.ip}</div>
              <div className="mt-2 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900/60 inline-block">
                {node.status}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Node Details Drawer */}
      {selectedNode && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs flex justify-between items-center animate-fadeIn">
          <div className="space-y-1">
            <div className="font-semibold text-slate-200">{selectedNode.name} ({selectedNode.type})</div>
            <div className="text-slate-400 font-mono text-[11px]">IP Address: {selectedNode.ip} | Node ID: {selectedNode.id}</div>
            <div className="text-slate-400">Current Security State: <span className="text-cyan-400 font-medium">{selectedNode.status}</span></div>
          </div>
          <button
            onClick={() => setSelectedNode(null)}
            className="px-3 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
          >
            Close Details
          </button>
        </div>
      )}
    </div>
  );
};
