import { createContext } from "react";

// formado básico de dados do usuário que serão armazenados
export interface IUserProps {
  _id: string;
  email: string;
}

// estrutura de valores que contexto de autenticação irá fornecer
export interface IAuthContextProps {
  user: IUserProps | null; // valor passado inicialmente ao estado
  setUser: (u: IUserProps | null) => void;
}

// contexto
export const AuthContext = createContext<IAuthContextProps>({
  user: null,
  setUser: () => {}, // valores padrões
});
