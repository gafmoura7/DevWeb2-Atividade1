import { createContext, useState, type ReactNode } from "react";

export interface ContextProps {
  entrada: string;
  setEntrada: (value: string) => void;
}

export const LetterContext = createContext<ContextProps | null>(null);

export function LetterProvider({ children }: { children: ReactNode }) {
  const [entrada, setEntrada] = useState("");

  return (
    <LetterContext.Provider value={{ entrada, setEntrada }}>
      {children}
    </LetterContext.Provider>
  );
}