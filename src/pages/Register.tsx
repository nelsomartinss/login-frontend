import { Box, Button, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { AuthLayout } from '../layouts/AuthLayout';
// import { GoogleButton } from '../components/GoogleButton';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/authService';

export const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async () => {
        try {
            setLoading(true);

            const token = await register(email, password);
            localStorage.setItem("token", token);

            navigate("/dashboard");
        } catch (error: any) {
            alert(error?.response?.data?.message || "Erro ao cadastrar");
        } finally {
            setLoading(false);
        }
    }

    return (
        <AuthLayout>
            <Typography
                variant="h6"
                mb={2}
                fontWeight={600}
            >
                Criar Conta
            </Typography>
            <Box>
                <TextField
                    label="Email"
                    type="email"
                    fullWidth
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <TextField
                    label="Senha"
                    type="password"
                    fullWidth
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                        marginTop: '8px'
                    }}
                />

                <Button
                    variant="contained"
                    fullWidth
                    onClick={handleRegister}
                    style={{
                        marginTop: '8px'
                    }}
                >
                    {loading ? "Cadastrando..." : "Cadastre-se"}
                </Button>

                {/* <GoogleButton /> */}

                <Typography
                    mt={2}
                    textAlign="center"
                    fontSize={14}
                >
                    <Link
                        to='/login'
                        style={{ textDecoration: "none" }}
                    >
                        Faça Login
                    </Link>
                </Typography>
            </Box>
        </AuthLayout>
    );
}