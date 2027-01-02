import React, { useState } from 'react';
import { Shield, Bell, Moon, Sun, User, Play, Radio, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useSimulation } from '../context/SimulationContext';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { currentSimulation, isRunning } = useSimulation();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <nav className="h-16 border-b border-slate-800 bg-cyber-card/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Brand logo & status */}
      <div className="flex items-center space-x-4">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:shadow-neon-cyan transition-all">
            <Shield className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400 bg-clip-text text-transparent">
              AI SOC vs Red Team
            </h1>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-mono">
              Safe Educational Environment
            </span>
          </div>
        </Link>

        {/* Live Simulation Indicator */}
        {currentSimulation && (
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs">
            <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
            <span className="text-slate-300 font-medium">{currentSimulation.title}</span>
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px]">
              {currentSimulation.difficulty}
            </span>
          </div>
        )}
      </div>

      {/* Right Action Icons & Profile */}
      <div className="flex items-center space-x-4">
        <Link
          to="/new-simulation"
          className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold text-xs transition-all shadow-neon-cyan"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Launch Simulation</span>
        </Link>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4 z-50">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800 mb-3">
                <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">SOC Alerts & System Events</h4>
                <span className="text-[10px] text-cyan-400 font-mono">3 New</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300">
                  <div className="font-semibold">Critical Threat Detected</div>
                  <div className="text-[11px] text-slate-400">Pass-the-Hash attempt on File Server</div>
                </div>
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300">
                  <div className="font-semibold">Spearphishing Email Logged</div>
                  <div className="text-[11px] text-slate-400">Mail Gateway quarantined invoice.docm</div>
                </div>
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  <div className="font-semibold">Automated Isolation</div>
                  <div className="text-[11px] text-slate-400">Workstation HR isolated successfully</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-amber-400 transition-colors"
          title="Toggle Theme"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* User Info */}
        <div className="flex items-center space-x-2 pl-3 border-l border-slate-800">
          {user ? (
            <>
              <div className="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-400 font-bold text-xs">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-slate-200">{user.username}</div>
                <div className="text-[10px] text-slate-400">{user.role}</div>
              </div>
              <button onClick={logout} className="text-xs text-slate-400 hover:text-cyan-400">Sign out</button>
            </>
          ) : (
            <Link to="/login" className="text-xs font-semibold text-cyan-400 hover:underline">Sign in</Link>
          )}
        </div>
      </div>
    </nav>
  );
};
