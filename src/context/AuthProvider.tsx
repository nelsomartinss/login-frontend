import { useState } from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { IUserProps } from "./AuthContext";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // carregando o usuário DIRECTAMENTE no estado inicial
  const [user, setUser] = useState<IUserProps | null>(() => {
    const stored = localStorage.getItem("user");
    if (!stored) return null;

    try {
      return JSON.parse(stored) as IUserProps;
    } catch {
      return null;
    }
  });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
