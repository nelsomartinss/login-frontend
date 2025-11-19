// importando creaTheme para criação de temas
import { createTheme } from "@mui/material/styles";

// criando tema
export const theme = createTheme({
    palette: { // paleta de cores
        primary: {
            main: "#1976d2",
        },
        secondary: {
            main: "#9c27b0",
        },
        background: {
            default: "#f5f5f5",
        },
    },
    // fontes
    typography: {
        fontFamily: "Inter, Roboto, sans-serif",
    },
})