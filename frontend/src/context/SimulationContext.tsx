import React, { createContext, useContext, useState, useEffect } from 'react';
import { SimulationData } from '../types';
import { useAuth } from './AuthContext';

interface SimulationContextType {
  currentSimulation: SimulationData | null;
  setCurrentSimulation: (sim: SimulationData | null) => void;
  isRunning: boolean;
  setIsRunning: (running: boolean) => void;
  activeStepIndex: number;
  setActiveStepIndex: (idx: number) => void;
}

const SimulationContext = createContext<SimulationContextType>({
  currentSimulation: null,
  setCurrentSimulation: () => {},
  isRunning: false,
  setIsRunning: () => {},
  activeStepIndex: 0,
  setActiveStepIndex: () => {}
});

export const SimulationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSimulation, setCurrentSimulation] = useState<SimulationData | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const { token } = useAuth();

  // On sign out, drop the last run so the next person on this browser cannot read it.
  useEffect(() => {
    if (!token) {
      setCurrentSimulation(null);
      setActiveStepIndex(0);
    }
  }, [token]);

  return (
    <SimulationContext.Provider value={{
      currentSimulation,
      setCurrentSimulation,
      isRunning,
      setIsRunning,
      activeStepIndex,
      setActiveStepIndex
    }}>
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => useContext(SimulationContext);
