import { miniCells } from '../utils/heatmapUtils';
import HeatmapCell from './HeatmapCell';

type Props = {
  completions: string[];
  onToggle: (date: string) => void;
};

export default function MiniHeatmap({ completions, onToggle }: Props) {
  const cells = miniCells(completions);
  // 4 rows × 7 cols = 28 cells
  const weeks: typeof cells[] = [];
  for (let w = 0; w < 4; w++) {
    weeks.push(cells.slice(w * 7, w * 7 + 7));
  }

  return (
    <div className="flex gap-1">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-1">
          {week.map(cell => (
            <HeatmapCell key={cell.date} cell={cell} onToggle={onToggle} size="sm" />
          ))}
        </div>
      ))}
    </div>
  );
}
