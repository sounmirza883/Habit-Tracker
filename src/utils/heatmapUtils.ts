import dayjs from 'dayjs';
import type { HeatmapCell } from '../types';

export function generateCells(year: number, completions: string[]): HeatmapCell[] {
  const set = new Set(completions);
  const today = dayjs().startOf('day');
  const start = dayjs(`${year}-01-01`);
  const end = dayjs(`${year}-12-31`);
  const cells: HeatmapCell[] = [];
  let cursor = start;
  while (cursor.isSame(end) || cursor.isBefore(end)) {
    const date = cursor.format('YYYY-MM-DD');
    cells.push({
      date,
      isCompleted: set.has(date),
      isFuture: cursor.isAfter(today),
      isToday: cursor.isSame(today),
    });
    cursor = cursor.add(1, 'day');
  }
  return cells;
}

export function miniCells(completions: string[]): HeatmapCell[] {
  const set = new Set(completions);
  const today = dayjs().startOf('day');
  const cells: HeatmapCell[] = [];
  for (let i = 27; i >= 0; i--) {
    const d = today.subtract(i, 'day');
    const date = d.format('YYYY-MM-DD');
    cells.push({
      date,
      isCompleted: set.has(date),
      isFuture: false,
      isToday: d.isSame(today),
    });
  }
  return cells;
}
