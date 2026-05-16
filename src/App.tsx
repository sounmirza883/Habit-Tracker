import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import HabitDetail from './components/HabitDetail';
import { useHabits } from './hooks/useHabits';

export default function App() {
  const habitStore = useHabits();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard {...habitStore} />} />
        <Route path="/habit/:id" element={<HabitDetail {...habitStore} />} />
      </Routes>
    </BrowserRouter>
  );
}
