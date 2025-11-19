import axios from 'axios'; // importando axios
// o axios é responsavel por fazer requisições http baseado em promises que automaticamente serializa os dados do POST em json para o servidor e depois desfaz isso para objetos javascript

export const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: false,
})