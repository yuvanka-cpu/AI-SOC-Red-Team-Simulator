import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldAlert,
  Crosshair,
  ShieldCheck,
  Clock,
  Grid,
  AlertTriangle,
  Play,
  TrendingUp,
  Activity
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
import { NetworkTopology } from '../components/NetworkTopology';
import { useSimulation } from '../context/SimulationContext';

export const DashboardPage: React.FC = () => {
  const { currentSimulation } = useSimulation();

  // Mock charts data
  const historyData = [
    { name: 'Sim #1', DetectionRate: 65, RiskScore: 6.8 },
    { name: 'Sim #2', DetectionRate: 80, RiskScore: 4.5 },
    { name: 'Sim #3', DetectionRate: 75, RiskScore: 5.2 },
    { name: 'Sim #4', DetectionRate: 90, RiskScore: 3.1 },
    { name: 'Sim #5', DetectionRate: 85, RiskScore: 3.8 },
  ];

  const attackVsDefenseData = [
    { name: 'Detected Attacks', value: 16, color: '#10b981' },
    { name: 'Missed Attacks', value: 8, color: '#ef4444' }
  ];

  const mitreDistributionData = [
    { technique: 'Spearphishing (T1566)', count: 8 },
    { technique: 'Pwd Spraying (T1110)', count: 6 },
    { technique: 'SQL Injection (T1190)', count: 5 },
    { technique: 'Pass-the-Hash (T1021)', count: 4 },
    { technique: 'Ransomware (T1486)', count: 3 }
  ];

  const defaultNodes = currentSimulation?.network_nodes || [
    { id: 'fw-01', name: 'Perimeter Firewall', type: 'Firewall', status: 'Normal', ip: '10.0.0.1' },
    { id: 'webapp-01', name: 'Web Application', type: 'Server', status: 'Targeted', ip: '10.0.1.50' },
    { id: 'workstation-hr', name: 'HR Workstation', type: 'Workstation', status: 'Isolated', ip: '10.0.2.105' },
    { id: 'fileserver-01', name: 'Corporate File Server', type: 'Server', status: 'Normal', ip: '10.0.1.10' },
    { id: 'dc01', name: 'Primary Domain Controller', type: 'Domain Controller', status: 'Normal', ip: '10.0.1.2' }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-slate-900 via-cyber-card to-slate-950">
        <div>
          <h2 className="text-xl font-extrabold text-slate-100 flex items-center space-x-2">
            <span>SOC & Red Team Command Dashboard</span>
            <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time metric telemetry, attack detection efficiency, and risk posture.
          </p>
        </div>

        <Link
          to="/new-simulation"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs transition-all shadow-neon-cyan flex items-center space-x-2 shrink-0"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Launch New Simulation</span>
        </Link>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Card 1 */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-semibold">Total Simulations</span>
            <ShieldAlert className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-100">24</div>
          <div className="text-[10px] text-emerald-400 font-mono">+4 this week</div>
        </div>

        {/* Card 2 */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-semibold">Successful Attacks</span>
            <Crosshair className="w-4 h-4 text-red-400" />
          </div>
          <div className="text-2xl font-extrabold text-red-400">8</div>
          <div className="text-[10px] text-slate-400 font-mono">33.3% Red success</div>
        </div>

        {/* Card 3 */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-semibold">Detected Attacks</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-400">16</div>
          <div className="text-[10px] text-emerald-400 font-mono">66.7% Detection Rate</div>
        </div>

        {/* Card 4 */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-semibold">Avg Response Time</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-100">14.2s</div>
          <div className="text-[10px] text-emerald-400 font-mono">-2.4s faster</div>
        </div>

        {/* Card 5 */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-semibold">MITRE Techniques</span>
            <Grid className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-extrabold text-slate-100">11</div>
          <div className="text-[10px] text-purple-400 font-mono">Mapped ATT&CK</div>
        </div>

        {/* Card 6 */}
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-semibold">Risk Score</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-400">4.2<span className="text-xs text-slate-500">/10</span></div>
          <div className="text-[10px] text-emerald-400 font-mono">Moderate Risk</div>
        </div>
      </div>

      {/* Network Topology */}
      <NetworkTopology nodes={defaultNodes} />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Detection Rate Trend */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 lg:col-span-2">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
              Detection Rate & Risk Score History
            </h3>
            <span className="text-[10px] text-cyan-400 font-mono">Last 5 Runs</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historyData}>
                <defs>
                  <linearGradient id="colorDetection" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                <Area type="monotone" dataKey="DetectionRate" stroke="#10b981" fillOpacity={1} fill="url(#colorDetection)" name="Detection Rate (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attack vs Defense Ratio */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            Attack Detection Ratio
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attackVsDefenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {attackVsDefenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
