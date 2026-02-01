import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTaskManager } from './useTaskManager';

describe('useTaskManager', () => {
  it('initializes with empty tasks by default', () => {
    const { result } = renderHook(() => useTaskManager());
    expect(result.current.tasks).toHaveLength(0);
  });

  it('initializes with provided tasks', () => {
    const initialTasks = [
      {
        id: '1',
        title: 'Test',
        completed: false,
        priority: 'medium' as const,
        createdAt: new Date(),
      },
    ];
    const { result } = renderHook(() => useTaskManager(initialTasks));
    expect(result.current.tasks).toHaveLength(1);
  });

  describe('addTask', () => {
    it('adds a new task', () => {
      const { result } = renderHook(() => useTaskManager());

      act(() => {
        result.current.addTask('New Task', 'high');
      });

      expect(result.current.tasks).toHaveLength(1);
      expect(result.current.tasks[0].title).toBe('New Task');
      expect(result.current.tasks[0].priority).toBe('high');
      expect(result.current.tasks[0].completed).toBe(false);
    });

    it('does not add task with empty title', () => {
      const { result } = renderHook(() => useTaskManager());

      act(() => {
        result.current.addTask('', 'low');
      });

      expect(result.current.tasks).toHaveLength(0);
    });

    it('does not add task with whitespace-only title', () => {
      const { result } = renderHook(() => useTaskManager());

      act(() => {
        result.current.addTask('   ', 'low');
      });

      expect(result.current.tasks).toHaveLength(0);
    });
  });

  describe('toggleTask', () => {
    it('toggles task completion status', () => {
      const initialTasks = [
        {
          id: '1',
          title: 'Test',
          completed: false,
          priority: 'medium' as const,
          createdAt: new Date(),
        },
      ];
      const { result } = renderHook(() => useTaskManager(initialTasks));

      act(() => {
        result.current.toggleTask('1');
      });

      expect(result.current.tasks[0].completed).toBe(true);

      act(() => {
        result.current.toggleTask('1');
      });

      expect(result.current.tasks[0].completed).toBe(false);
    });

    it('does nothing for non-existent task id', () => {
      const initialTasks = [
        {
          id: '1',
          title: 'Test',
          completed: false,
          priority: 'medium' as const,
          createdAt: new Date(),
        },
      ];
      const { result } = renderHook(() => useTaskManager(initialTasks));

      act(() => {
        result.current.toggleTask('non-existent');
      });

      expect(result.current.tasks).toHaveLength(1);
      expect(result.current.tasks[0].completed).toBe(false);
    });
  });

  describe('deleteTask', () => {
    it('removes a task by id', () => {
      const initialTasks = [
        {
          id: '1',
          title: 'Test 1',
          completed: false,
          priority: 'medium' as const,
          createdAt: new Date(),
        },
        {
          id: '2',
          title: 'Test 2',
          completed: false,
          priority: 'low' as const,
          createdAt: new Date(),
        },
      ];
      const { result } = renderHook(() => useTaskManager(initialTasks));

      act(() => {
        result.current.deleteTask('1');
      });

      expect(result.current.tasks).toHaveLength(1);
      expect(result.current.tasks[0].id).toBe('2');
    });

    it('does nothing for non-existent task id', () => {
      const initialTasks = [
        {
          id: '1',
          title: 'Test',
          completed: false,
          priority: 'medium' as const,
          createdAt: new Date(),
        },
      ];
      const { result } = renderHook(() => useTaskManager(initialTasks));

      act(() => {
        result.current.deleteTask('non-existent');
      });

      expect(result.current.tasks).toHaveLength(1);
    });
  });
});
