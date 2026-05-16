import { useState } from 'react';
import type { Habit } from '../types';
import HabitCard from './HabitCard';
import AddHabitModal from './AddHabitModal';

type Props = {
  habits: Habit[];
  addHabit: (name: string, icon: string) => void;
  updateHabit: (id: string, name: string, icon: string) => void;
  deleteHabit: (id: string) => void;
  toggleDay: (id: string, date: string) => void;
};

export default function Dashboard({ habits, addHabit, toggleDay }: Props) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌱</span>
            <h1 className="text-xl font-bold text-gray-900">Habit Tracker</h1>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            + Add Habit
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {habits.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🌱</p>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">No habits yet</h2>
            <p className="text-gray-500 mb-6">Start building better habits today.</p>
            <button
              onClick={() => setShowModal(true)}
              className="bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Add your first habit
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {habits.map(h => (
              <HabitCard key={h.id} habit={h} onToggleDay={toggleDay} />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <AddHabitModal
          onSave={addHabit}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
