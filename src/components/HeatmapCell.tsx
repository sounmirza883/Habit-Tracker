import type { HeatmapCell as Cell } from '../types';

type Props = {
  cell: Cell;
  onToggle?: (date: string) => void;
  size?: 'sm' | 'md';
};

export default function HeatmapCell({ cell, onToggle, size = 'md' }: Props) {
  const dim = size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5';

  let bg = 'bg-gray-200';
  if (cell.isFuture) bg = 'bg-gray-100';
  else if (cell.isCompleted) bg = 'bg-green-500';

  const ring = cell.isToday ? 'ring-2 ring-amber-400 ring-offset-1' : '';
  const cursor = cell.isFuture ? 'cursor-default' : 'cursor-pointer hover:opacity-75';

  return (
    <div
      className={`${dim} rounded-sm ${bg} ${ring} ${cursor} transition-opacity`}
      title={cell.date}
      onClick={() => {
        if (!cell.isFuture && onToggle) onToggle(cell.date);
      }}
    />
  );
}
