export type Habit = {
  id: string;
  name: string;
  icon: string;
  createdAt: string;
  completions: string[];
};

export type HeatmapCell = {
  date: string;
  isCompleted: boolean;
  isFuture: boolean;
  isToday: boolean;
};
