import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

// importando tema
import { CssBaseline, ThemeProvider } from "@mui/material";
/*
 themeProvider - injetar um tema personalizado
 CssBaseline - Resetar o css
 */
import { theme } from './styles/theme.ts';
import { AuthProvider } from './context/AuthProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <ThemeProvider theme={theme}>  {/* tema adicionado */}
        <CssBaseline> { /* reset de estilos */}
          <App />
        </CssBaseline>
      </ThemeProvider>
    </AuthProvider>
  </StrictMode>,
)
