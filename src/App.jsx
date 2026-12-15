
import { Navigate, Route, Routes } from 'react-router-dom';

import {
  HomePage,
  Objetivo,
  PlanPage,
  Successionpage,
  Choice,
} from './components/index.js';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/planeje" element={<PlanPage />} />
      <Route path="/objetivo" element={<Objetivo />} />
      <Route path="/succession" element={<Successionpage />} />
      <Route path="/choice" element={<Choice />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

