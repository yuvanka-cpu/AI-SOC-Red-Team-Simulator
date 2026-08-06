import React, { createContext, useContext, useState } from 'react';
import { SimulationData } from '../types';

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
