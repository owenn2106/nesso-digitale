import { describe, it, expect } from 'vitest';
import { createTask, filterAndSortTasks } from './taskUtils';
import type { Task, TaskFilters } from '../types/task';

describe('createTask', () => {
  it('creates a task with the given title and priority', () => {
    const task = createTask('Test Task', 'medium');

    expect(task.title).toBe('Test Task');
    expect(task.priority).toBe('medium');
    expect(task.completed).toBe(false);
    expect(task.id).toBeDefined();
    expect(task.createdAt).toBeInstanceOf(Date);
  });

  it('trims whitespace from title', () => {
    const task = createTask('  Trimmed Title  ', 'low');
    expect(task.title).toBe('Trimmed Title');
  });
});

describe('filterAndSortTasks', () => {
  const baseTasks: Task[] = [
    {
      id: '1',
      title: 'First task',
      completed: false,
      priority: 'low',
      createdAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      title: 'Second task',
      completed: true,
      priority: 'high',
      createdAt: new Date('2024-01-02'),
    },
    {
      id: '3',
      title: 'Third task',
      completed: false,
      priority: 'medium',
      createdAt: new Date('2024-01-03'),
    },
  ];

  const defaultFilters: TaskFilters = {
    status: 'all',
    sortField: 'createdAt',
    sortDirection: 'asc',
    searchQuery: '',
  };

  describe('status filtering', () => {
    it('returns all tasks when status is "all"', () => {
      const result = filterAndSortTasks(baseTasks, defaultFilters);
      expect(result).toHaveLength(3);
    });

    it('returns only active tasks when status is "active"', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        status: 'active',
      });
      expect(result).toHaveLength(2);
      expect(result.every((t) => !t.completed)).toBe(true);
    });

    it('returns only completed tasks when status is "completed"', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        status: 'completed',
      });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('2');
    });
  });

  describe('search filtering', () => {
    it('filters by search query (case insensitive)', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        searchQuery: 'FIRST',
      });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('1');
    });

    it('returns all matching tasks', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        searchQuery: 'task',
      });
      expect(result).toHaveLength(3);
    });

    it('trims search query whitespace', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        searchQuery: '  first  ',
      });
      expect(result).toHaveLength(1);
    });
  });

  describe('sorting by createdAt', () => {
    it('sorts ascending by createdAt', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        sortField: 'createdAt',
        sortDirection: 'asc',
      });
      expect(result[0].id).toBe('1');
      expect(result[2].id).toBe('3');
    });

    it('sorts descending by createdAt', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        sortField: 'createdAt',
        sortDirection: 'desc',
      });
      expect(result[0].id).toBe('3');
      expect(result[2].id).toBe('1');
    });
  });

  describe('sorting by priority', () => {
    it('sorts ascending by priority (low first)', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        sortField: 'priority',
        sortDirection: 'asc',
      });
      expect(result[0].priority).toBe('low');
      expect(result[2].priority).toBe('high');
    });

    it('sorts descending by priority (high first)', () => {
      const result = filterAndSortTasks(baseTasks, {
        ...defaultFilters,
        sortField: 'priority',
        sortDirection: 'desc',
      });
      expect(result[0].priority).toBe('high');
      expect(result[2].priority).toBe('low');
    });
  });

  describe('combined filters', () => {
    it('applies search, status, and sort together', () => {
      const result = filterAndSortTasks(baseTasks, {
        status: 'active',
        sortField: 'priority',
        sortDirection: 'desc',
        searchQuery: 'task',
      });
      expect(result).toHaveLength(2);
      expect(result[0].priority).toBe('medium');
      expect(result[1].priority).toBe('low');
    });
  });
});
