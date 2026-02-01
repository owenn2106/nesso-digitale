import type { Task, TaskFilters, Priority } from '../types/task';

const PRIORITY_ORDER: Record<Priority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export function createTask(title: string, priority: Priority): Task {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    completed: false,
    priority,
    createdAt: new Date(),
  };
}

export function filterAndSortTasks(tasks: Task[], filters: TaskFilters): Task[] {
  let result = [...tasks];

  // Filter by search query
  if (filters.searchQuery.trim()) {
    const query = filters.searchQuery.toLowerCase().trim();
    result = result.filter((task) =>
      task.title.toLowerCase().includes(query)
    );
  }

  // Filter by status
  if (filters.status === 'active') {
    result = result.filter((task) => !task.completed);
  } else if (filters.status === 'completed') {
    result = result.filter((task) => task.completed);
  }

  // Sort
  result.sort((a, b) => {
    let comparison = 0;

    if (filters.sortField === 'createdAt') {
      comparison = a.createdAt.getTime() - b.createdAt.getTime();
    } else if (filters.sortField === 'priority') {
      comparison = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    }

    return filters.sortDirection === 'asc' ? comparison : -comparison;
  });

  return result;
}
