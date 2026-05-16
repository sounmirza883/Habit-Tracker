type Props = {
  total: number;
  currentStreak: number;
  longestStreak: number;
  completionPct: number;
};

export default function StatsBar({ total, currentStreak, longestStreak, completionPct }: Props) {
  const stats = [
    { label: 'Total', value: total, emoji: '📅' },
    { label: 'Current Streak', value: `${currentStreak}d`, emoji: '🔥' },
    { label: 'Longest Streak', value: `${longestStreak}d`, emoji: '🏆' },
    { label: 'Completion', value: `${completionPct}%`, emoji: '✅' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
          <div className="text-2xl mb-1">{s.emoji}</div>
          <div className="text-xl font-bold text-gray-800">{s.value}</div>
          <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
