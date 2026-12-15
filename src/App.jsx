
import { Navigate, Route, Routes } from 'react-router-dom';

import {
  HomePage,
  Objetivo,
  PlanPage,
  Successionpage,
  Choice,
} from './components/index.js';

import Cadastro from './components/Cadastro.jsx';
import Login from './components/Login.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route path="/planeje" element={<PlanPage />} />

      <Route path="/objetivo" element={<Objetivo />} />

      <Route path="/succession" element={<Successionpage />} />

      <Route path="/choice" element={<Choice />} />

      <Route path="/cadastro" element={<Cadastro />} />

      <Route path="/login" element={<Login />} />

      <Route path="/cadastro" element={<Cadastro />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
