import { useState, useCallback } from 'react';
import type { Habit } from '../types';
import { getHabits, saveHabits } from '../utils/storage';

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(() => getHabits());

  const persist = useCallback((next: Habit[]) => {
    setHabits(next);
    saveHabits(next);
  }, []);

  const addHabit = useCallback(
    (name: string, icon: string) => {
      const habit: Habit = {
        id: crypto.randomUUID(),
        name,
        icon,
        createdAt: new Date().toISOString().slice(0, 10),
        completions: [],
      };
      persist([...habits, habit]);
    },
    [habits, persist],
  );

  const updateHabit = useCallback(
    (id: string, name: string, icon: string) => {
      persist(habits.map(h => (h.id === id ? { ...h, name, icon } : h)));
    },
    [habits, persist],
  );

  const deleteHabit = useCallback(
    (id: string) => {
      persist(habits.filter(h => h.id !== id));
    },
    [habits, persist],
  );

  const toggleDay = useCallback(
    (id: string, date: string) => {
      persist(
        habits.map(h => {
          if (h.id !== id) return h;
          const has = h.completions.includes(date);
          const completions = has
            ? h.completions.filter(d => d !== date)
            : [...h.completions, date].sort();
          return { ...h, completions };
        }),
      );
    },
    [habits, persist],
  );

  return { habits, addHabit, updateHabit, deleteHabit, toggleDay };
}
