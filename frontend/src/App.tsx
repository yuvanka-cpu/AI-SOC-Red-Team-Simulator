import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SimulationProvider } from './context/SimulationContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';

import { LoginRegisterPage } from './pages/LoginRegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { NewSimulationPage } from './pages/NewSimulationPage';
import { RedTeamPanelPage } from './pages/RedTeamPanelPage';
import { BlueTeamPanelPage } from './pages/BlueTeamPanelPage';
import { AttackTimelinePage } from './pages/AttackTimelinePage';
import { MitreAttackPage } from './pages/MitreAttackPage';
import { LiveLogsPage } from './pages/LiveLogsPage';
import { IncidentReportPage } from './pages/IncidentReportPage';
import { LearningModePage } from './pages/LearningModePage';
import { LeaderboardPage } from './pages/LeaderboardPage';

const RequireLogin: React.FC = () => {
  const { token } = useAuth();
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SimulationProvider>
          <Router>
            <div className="min-h-screen bg-cyber-bg text-slate-100 flex flex-col font-sans">
              <Navbar />
              <div className="flex flex-1">
                <Sidebar />
                <main className="flex-1 p-6 overflow-y-auto">
                  <Routes>
                    <Route path="/login" element={<LoginRegisterPage />} />
                    <Route element={<RequireLogin />}>
                      <Route path="/" element={<DashboardPage />} />
                      <Route path="/new-simulation" element={<NewSimulationPage />} />
                      <Route path="/red-team" element={<RedTeamPanelPage />} />
                      <Route path="/blue-team" element={<BlueTeamPanelPage />} />
                      <Route path="/timeline" element={<AttackTimelinePage />} />
                      <Route path="/mitre-attack" element={<MitreAttackPage />} />
                      <Route path="/live-logs" element={<LiveLogsPage />} />
                      <Route path="/incident-report" element={<IncidentReportPage />} />
                      <Route path="/learning-mode" element={<LearningModePage />} />
                      <Route path="/leaderboard" element={<LeaderboardPage />} />
                    </Route>
                  </Routes>
                </main>
              </div>
            </div>
          </Router>
        </SimulationProvider>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
