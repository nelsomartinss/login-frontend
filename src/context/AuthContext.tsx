import { createContext, ReactNode, useEffect, useState } from "react";

// formado básico de dados do usuário que serão armazenados
interface User {
  _id: string;
  email: string;
}

// estrutura de valores que contexto de autenticação irá fornecer
interface AuthContextProps {
  user: User | null; // valor passado inicialmente ao estado
  setUser: (u: User | null) => void;
}

// contexto
export const AuthContext = createContext<AuthContextProps>({
  user: null,
  setUser: () => {}, // valores padrões
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null); // estado real que será compartilhado, começa com null o usuario estando logado

  // efeito colateral
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []); // verifica se há um item chamado user no localstorage, se encontrar ele retorna um json e chama o setUser

  return (
    <AuthContext.Provider value={{ user, setUser }}> {/* injeta o estado dinamico user e a função que atualiza o estado setUser em todo o contexto */}
      {children}
    </AuthContext.Provider>
  );
};
