export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  created_at?: string;
}

export interface SimulationStep {
  step_id: number;
  stage: string;
  tactic: string;
  technique_id: string;
  technique_name: string;
  red_team_action: string;
  red_team_rationale: string;
  success_probability: number;
  is_successful: boolean;
  blue_team_action: string;
  blue_team_detected: boolean;
  reached?: boolean;
  is_contained?: boolean;
  detection_confidence: number;
  time_to_detect_sec: number;
  time_to_respond_sec: number;
  target_node: string;
  severity: string;
  logs_generated: LogEntry[];
  learning_notes: {
    beginner_explanation: string;
    why_it_matters: string;
    best_practices: string;
    doc_url: string;
  };
  ai_commentary: string;
}

export interface NetworkNode {
  id: string;
  name: string;
  type: string;
  status: 'Normal' | 'Targeted' | 'Compromised' | 'Isolated';
  ip: string;
}

export interface MitreItem {
  technique_id: string;
  technique_name: string;
  tactic: string;
  description: string;
  detection_status: 'Detected' | 'Missed' | 'Not reached';
}

export interface LogEntry {
  timestamp: string;
  log_type: string;
  source: string;
  event_id: number;
  severity: 'Info' | 'Low' | 'Medium' | 'High' | 'Critical';
  message: string;
  raw_json?: any;
}

export interface SimulationData {
  id?: number;
  title: string;
  scenario_type: string;
  difficulty: string;
  overall_risk_score: number;
  time_to_detect_seconds: number;
  time_to_respond_seconds: number;
  detection_rate_pct: number;
  total_steps: number;
  detected_steps: number;
  missed_steps: number;
  steps: SimulationStep[];
  network_nodes: NetworkNode[];
  mitre_summary: MitreItem[];
  logs: LogEntry[];
  created_at?: string;
}

export interface IncidentReport {
  title: string;
  executive_summary: string;
  technical_summary: string;
  attack_chain: string[];
  detected_events: string[];
  missed_events: string[];
  recommendations: string[];
  lessons_learned: string[];
  metrics: {
    risk_score: number;
    detection_rate: number;
    ttd_sec: number;
    ttr_sec: number;
  };
}

export interface LeaderboardEntry {
  rank: number;
  id: number;
  user_name: string;
  scenario_type: string;
  difficulty: string;
  detection_rate_pct: number;
  overall_risk_score: number;
  time_to_respond_seconds: number;
  created_at: string;
}
