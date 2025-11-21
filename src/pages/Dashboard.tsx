import { useContext, useEffect } from "react";
// useContext permite que o componente acesse e consuma funções de login e logout
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Avatar, Box, Typography } from "@mui/material";
// avatar é um componente visual para exibir imagem de perfil

export const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: 4,
        }}
      >
        <Avatar />
        <Typography variant="h6">{user.email}</Typography>
      </Box>
      <Typography variant="h4">Bem-vindo ao sistema!</Typography>
    </Box>
  );
};
