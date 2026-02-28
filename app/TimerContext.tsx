import React, { createContext, ReactNode, useContext, useState } from "react";

export type TimerContextType = {
  timerEnabled: boolean;
  setTimerEnabled: (value: boolean) => void;
};

const TimerContext = createContext<TimerContextType | undefined>(undefined);

export const TimerProvider = ({ children }: { children: ReactNode }) => {
  const [timerEnabled, setTimerEnabled] = useState(false);

  return (
    <TimerContext.Provider value={{ timerEnabled, setTimerEnabled }}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error("useTimer must be used within a TimerProvider");
  }
  return context;
};
