import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export const NotFound = () => {
    return (
        <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
            textAlign="center"
            padding={2}
        >
            <Typography variant="h2" fontWeight={700} color="primary" mb={2}>
                404
            </Typography>

            <Typography variant="h6" mb={2}>
                Página não encontrada
            </Typography>

            <Typography variant="body1" color="text.secondary" mb={4}>
                A página que você está tentando acessar não existe ou foi movida.
            </Typography>

            <Button
                component={Link}
                to="/"
                variant="contained"
                size="large"
                sx={{ textTransform: "none" }}
            >
                Voltar ao início
            </Button>
        </Box>
    );
}