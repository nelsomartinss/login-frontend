import { Box, Button, TextField, Typography } from "@mui/material";
// TextFiled também é um wrapper que cria um input com o design do material ui
import { useContext, useState } from "react";
// Um hook que faz o componente ter uma memória e se reenderizar com base nela
import { AuthLayout } from "../layouts/AuthLayout";
// import { GoogleButton } from '../components/GoogleButton';
import { Link, useNavigate } from "react-router-dom"; // ajuda a navegarmos com base em url sem recarregar a página inteira, substitui a tag <a>
// react-router-dom - biblioteca react que mapeia os componentes
import type { AxiosError } from "axios";

import { login } from "../services/authService";
import { AuthContext } from "../context/AuthContext";

interface IUserProps {
  _id: string;
  email: string;
  provider: string;
}

interface ILoginResponseProps {
  message?: string;
  user?: IUserProps;
  token?: string;
}


export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const handleLogin = async () => {
    try {
      setLoading(true);

      const response: ILoginResponseProps = await login(email, password);

      // se o backend não enviar o resultado esperado
      if (!response || !response.user) {
        throw new Error("Resposta inválida do servidor");
      }

      // salvando usuário no localStorege e no context
      if (response.token) {
        localStorage.setItem("token", response.token);
      }

      localStorage.setItem("user", JSON.stringify(response.user));
      setUser(response.user);

      // Redireciona para a página protegida (dashboard)
      navigate("/Dashboard");
    } catch (error: unknown) {
      const err = error as AxiosError<{ message: string }>;
      alert(err.response?.data?.message || "Erro ao fazer login");
    } finally {
      setLoading(false);
    }
    console.log(`Login: ${email} ${password}`);
  };

  return (
    <AuthLayout>
      <Typography variant="h6" mb={2} fontWeight={600}>
        Entrar
      </Typography>
      <Box>
        <TextField
          label="Email"
          type="email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)} // onChange manipula eventos, ele dispara sempre que o valoor input é modificado. O 'e' é um argumento para a função, esse 'e' captura o valor digitado no input
        />
        <TextField
          label="Senha"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            marginTop: "8px",
          }}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleLogin}
          style={{
            marginTop: "8px",
          }}
        >
          {loading ? "Entrando..." : "Entrar"}
        </Button>

        {/* <GoogleButton /> */}

        <Typography mt={2} textAlign="center" fontSize={14}>
          Já tem conta? {/* espaçamento */}
          <Link to="/register" style={{ textDecoration: "none" }}>
            Cadastre-se
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
};
