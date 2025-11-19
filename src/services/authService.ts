import { api } from './api';

interface IAuthResponse {
    token: string;
}

// função assincrona que recebe dois parametros do tipo string
export const login = async (email: string, password: string): Promise<string> => { // ambas são tipadas para retornar uma promise
    // envia uma requisição POST para o endpoint /auth/login
    // o email e password é enviado no corpo da requisição
    const response = await api.post<IAuthResponse>("/auth/login", {
        email,
        password,
    }); // isso é a resposta

    return response.data.token;
} 

export const register = async (email: string, password: string): Promise<string> => {
    const response = await api.post<IAuthResponse>("/auth/register", {
        email,
        password
    })

    return response.data.token;
}