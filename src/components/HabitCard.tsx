import { useNavigate } from 'react-router-dom';
import type { Habit } from '../types';
import { currentStreak, longestStreak } from '../utils/streakUtils';
import MiniHeatmap from './MiniHeatmap';

type Props = {
  habit: Habit;
  onToggleDay: (id: string, date: string) => void;
};

export default function HabitCard({ habit, onToggleDay }: Props) {
  const navigate = useNavigate();
  const cs = currentStreak(habit.completions);
  const ls = longestStreak(habit.completions);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{habit.icon}</span>
          <h3 className="text-lg font-semibold text-gray-800 truncate max-w-[180px]">{habit.name}</h3>
        </div>
        <button
          onClick={() => navigate(`/habit/${habit.id}`)}
          className="text-sm text-green-600 font-medium hover:text-green-700 transition-colors shrink-0"
        >
          View &rarr;
        </button>
      </div>
      <div className="flex items-center gap-6 text-sm text-gray-600">
        <span>🔥 <span className="font-semibold text-gray-800">{cs}</span> day streak</span>
        <span>🏆 <span className="font-semibold text-gray-800">{ls}</span> best</span>
      </div>
      <MiniHeatmap
        completions={habit.completions}
        onToggle={date => onToggleDay(habit.id, date)}
      />
    </div>
  );
}
