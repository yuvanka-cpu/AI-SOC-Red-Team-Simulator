import React from 'react';
import { Grid } from 'lucide-react';
import { useSimulation } from '../context/SimulationContext';
import { MitreMatrix } from '../components/MitreMatrix';

export const MitreAttackPage: React.FC = () => {
  const { currentSimulation } = useSimulation();

  const mitreItems = currentSimulation?.mitre_summary || [
    {
      technique_id: 'T1566.001',
      technique_name: 'Spearphishing Attachment',
      tactic: 'Initial Access',
      description: 'Adversaries send spearphishing emails with malicious attachments to gain access.',
      detection_status: 'Detected'
    },
    {
      technique_id: 'T1110.003',
      technique_name: 'Password Spraying',
      tactic: 'Credential Access',
      description: 'Adversaries iterate through a list of usernames while trying a small number of commonly used passwords.',
      detection_status: 'Detected'
    },
    {
      technique_id: 'T1021.002',
      technique_name: 'SMB/Windows Admin Shares',
      tactic: 'Lateral Movement',
      description: 'Adversaries use valid credentials to remotely interact with administrative shares.',
      detection_status: 'Missed'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-1">
        <h2 className="text-xl font-bold text-slate-100 flex items-center space-x-2">
          <Grid className="w-5 h-5 text-cyan-400" />
          <span>MITRE ATT&CK Framework Knowledge Matrix</span>
        </h2>
        <p className="text-xs text-slate-400">
          Mapped tactics, techniques, and SOC detection validation against industry standard MITRE framework.
        </p>
      </div>

      <MitreMatrix mitreItems={mitreItems} />
    </div>
  );
};
