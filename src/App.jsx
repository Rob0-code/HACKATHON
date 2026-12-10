import { Navigate, Route, Routes } from 'react-router-dom';
import { HomePage, PlanPage } from './components/index.js';

/**
 * Centraliza as rotas da aplicação. Novas telas podem ser adicionadas aqui.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/planeje" element={<PlanPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
