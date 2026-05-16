import dayjs from 'dayjs';
import { generateCells } from '../utils/heatmapUtils';
import HeatmapCell from './HeatmapCell';
import type { HeatmapCell as Cell } from '../types';

type Props = {
  year: number;
  completions: string[];
  onToggle: (date: string) => void;
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

export default function YearHeatmap({ year, completions, onToggle }: Props) {
  const cells = generateCells(year, completions);

  // Build columns: each column = one week (Sun–Sat, index 0–6)
  // Find the day-of-week for Jan 1 (0=Sun..6=Sat)
  const jan1Dow = dayjs(`${year}-01-01`).day(); // 0=Sun
  // Pad the start so first column is week-aligned
  const padded: (Cell | null)[] = Array(jan1Dow).fill(null).concat(cells);
  // Pad end to fill last column
  const remainder = padded.length % 7;
  if (remainder !== 0) {
    for (let i = 0; i < 7 - remainder; i++) padded.push(null);
  }

  const weeks: (Cell | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  // Month label positions (column index of first week containing that month)
  const monthCols: { month: number; col: number }[] = [];
  weeks.forEach((week, col) => {
    week.forEach(cell => {
      if (cell) {
        const m = dayjs(cell.date).month();
        if (!monthCols.find(mc => mc.month === m)) {
          monthCols.push({ month: m, col });
        }
      }
    });
  });

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex flex-col gap-1 min-w-max">
        {/* Month labels */}
        <div className="flex gap-1 pl-8">
          {weeks.map((_, col) => {
            const mc = monthCols.find(m => m.col === col);
            return (
              <div key={col} className="w-3.5 text-[10px] text-gray-400 text-center">
                {mc ? MONTHS[mc.month] : ''}
              </div>
            );
          })}
        </div>

        {/* Grid rows: 7 rows (Sun–Sat) */}
        <div className="flex gap-1">
          {/* Day-of-week labels */}
          <div className="flex flex-col gap-1 w-8">
            {DAY_LABELS.map((label, i) => (
              <div key={i} className="h-3.5 text-[10px] text-gray-400 flex items-center justify-end pr-1">
                {label}
              </div>
            ))}
          </div>

          {/* Week columns */}
          {weeks.map((week, col) => (
            <div key={col} className="flex flex-col gap-1">
              {week.map((cell, row) =>
                cell ? (
                  <HeatmapCell key={cell.date} cell={cell} onToggle={onToggle} />
                ) : (
                  <div key={`empty-${col}-${row}`} className="w-3.5 h-3.5" />
                ),
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 pl-8 mt-1">
          <span className="text-xs text-gray-400">Less</span>
          <div className="w-3.5 h-3.5 rounded-sm bg-gray-200" />
          <div className="w-3.5 h-3.5 rounded-sm bg-green-300" />
          <div className="w-3.5 h-3.5 rounded-sm bg-green-500" />
          <span className="text-xs text-gray-400">More</span>
        </div>
      </div>
    </div>
  );
}
