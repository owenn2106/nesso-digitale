import { useMemo } from 'react';
import type { Task, TaskFilters } from '../types/task';
import { filterAndSortTasks } from '../utils/taskUtils';

export function useFilteredTasks(tasks: Task[], filters: TaskFilters) {
  const filteredTasks = useMemo(
    () => filterAndSortTasks(tasks, filters),
    [tasks, filters]
  );

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [tasks]);

  return { filteredTasks, stats };
}
