import { api } from "./api";

interface IAuthResponse {
  token: string;
}

// função assincrona que recebe dois parametros do tipo string
export async function login(email: string, password: string) {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
}

export const register = async (
  email: string,
  password: string
): Promise<string> => {
  const response = await api.post<IAuthResponse>("/auth/register", {
    email,
    password,
  });

  return response.data.token;
};
