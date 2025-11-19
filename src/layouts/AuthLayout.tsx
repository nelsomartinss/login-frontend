import { Box, Paper, Typography } from '@mui/material';
/*
    Box - Container (wrapper)
    Paper - Sombra e elevação
    Typography - Exibir texto
*/
import { type PropsWithChildren } from 'react'; // Utilizado para tipar as props de um componente, adiciona automaticamente a propriedade children
// prop - Propriedade, passar dados a um componente

export const AuthLayout = ({ children }: PropsWithChildren) => {
    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
            bgcolor="background.default"
            padding={2}
        >
            <Paper
                elevation={3}
                sx={{
                    width: "100%",
                    maxWidth: 420,
                    padding: 4,
                    borderRadius: 3,
                }}
            >
                <Typography
                    variant="h5"
                    mb={3}
                    textAlign="center"
                    fontWeight={600}
                >
                    Meu sistema
                </Typography>
                {children} {/* O componente AuthLayoyt é um wrapper então ele vai receber aqui conteúdos que vamos aninhar dentro dele */}
                { /* sem esse children não seria possivel criar esse elemento assim: <AuthLayout></AuthLayout> */}
            </Paper>
        </Box>
    )
}