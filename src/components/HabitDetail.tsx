import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import type { Habit } from '../types';
import { currentStreak, longestStreak } from '../utils/streakUtils';
import YearHeatmap from './YearHeatmap';
import StatsBar from './StatsBar';
import EditHabitModal from './EditHabitModal';

type Props = {
  habits: Habit[];
  updateHabit: (id: string, name: string, icon: string) => void;
  deleteHabit: (id: string) => void;
  toggleDay: (id: string, date: string) => void;
};

export default function HabitDetail({ habits, updateHabit, deleteHabit, toggleDay }: Props) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showEdit, setShowEdit] = useState(false);
  const [year, setYear] = useState(dayjs().year());

  const habit = habits.find(h => h.id === id);

  if (!habit) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Habit not found.</p>
          <button onClick={() => navigate('/')} className="text-green-600 font-medium hover:underline">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const cs = currentStreak(habit.completions);
  const ls = longestStreak(habit.completions);

  const daysThisYear = dayjs(`${year}-12-31`).diff(dayjs(`${year}-01-01`), 'day') + 1;
  const completedThisYear = habit.completions.filter(d => d.startsWith(`${year}`)).length;
  const pct = Math.round((completedThisYear / daysThisYear) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 transition-colors"
          >
            ← Back
          </button>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{habit.icon}</span>
            <h1 className="text-lg font-bold text-gray-900 truncate max-w-[200px]">{habit.name}</h1>
          </div>
          <button
            onClick={() => setShowEdit(true)}
            className="text-sm text-gray-500 hover:text-gray-700 font-medium transition-colors"
          >
            Edit
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <StatsBar
          total={habit.completions.length}
          currentStreak={cs}
          longestStreak={ls}
          completionPct={pct}
        />

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800">{year} Activity</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setYear(y => y - 1)}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors text-sm"
              >
                ‹
              </button>
              <span className="text-sm font-medium text-gray-700 w-12 text-center">{year}</span>
              <button
                onClick={() => setYear(y => y + 1)}
                disabled={year >= dayjs().year()}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-sm"
              >
                ›
              </button>
            </div>
          </div>
          <YearHeatmap
            year={year}
            completions={habit.completions}
            onToggle={date => toggleDay(habit.id, date)}
          />
        </div>
      </main>

      {showEdit && (
        <EditHabitModal
          habit={habit}
          onSave={(name, icon) => updateHabit(habit.id, name, icon)}
          onDelete={() => {
            deleteHabit(habit.id);
            navigate('/');
          }}
          onClose={() => setShowEdit(false)}
        />
      )}
    </div>
  );
}
