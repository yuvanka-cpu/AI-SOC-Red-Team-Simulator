import { SimulationStep } from './types';

export type Outcome = 'Isolated' | 'Detected' | 'Missed' | 'Not reached';

// Runs saved before this change have no `reached` or `is_contained` field.
export const stepOutcome = (step: SimulationStep): Outcome =>
  step.reached === false ? 'Not reached'
    : step.is_contained ? 'Isolated'
    : step.blue_team_detected ? 'Detected'
    : 'Missed';

export const outcomeStyle: Record<Outcome, string> = {
  Isolated: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  Detected: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
  Missed: 'bg-red-500/20 text-red-300 border border-red-500/30',
  'Not reached': 'bg-slate-700/40 text-slate-400 border border-slate-700',
};
