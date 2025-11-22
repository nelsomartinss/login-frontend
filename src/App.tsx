import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
/* BrowserRouter é o wrapper principal, envolve todaa aplicação
   Routes é um componente usado para agrupar todas as rotas
   Route define uma rota individual

*/
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { NotFound } from "./pages/NotFound";
import { Dashboard } from "./pages/Dashboard";

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* rota de redirecionado */}
        <Route path="/" element={<Navigate to="/login" />} />
        {/* rota de para login */}
        <Route path="/login" element={<Login />} />
        {/* rota de para tela de registro */}
        <Route path="/register" element={<Register />} />
        {/* primeira página depois do login */}
        <Route path="/dashboard" element={<Dashboard />} />
        {/* pagina não encontrada */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
