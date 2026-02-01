import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskItem } from './TaskItem';
import type { Task } from '../types/task';

describe('TaskItem', () => {
  const mockTask: Task = {
    id: '1',
    title: 'Test Task',
    completed: false,
    priority: 'medium',
    createdAt: new Date('2024-01-01'),
  };

  it('renders task title', () => {
    render(<TaskItem task={mockTask} onToggle={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('renders priority badge', () => {
    render(<TaskItem task={mockTask} onToggle={() => {}} onDelete={() => {}} />);
    expect(screen.getByText('medium')).toBeInTheDocument();
  });

  it('shows checkbox as unchecked for active task', () => {
    render(<TaskItem task={mockTask} onToggle={() => {}} onDelete={() => {}} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('shows checkbox as checked for completed task', () => {
    const completedTask = { ...mockTask, completed: true };
    render(<TaskItem task={completedTask} onToggle={() => {}} onDelete={() => {}} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('calls onToggle when checkbox is clicked', () => {
    const onToggle = vi.fn();
    render(<TaskItem task={mockTask} onToggle={onToggle} onDelete={() => {}} />);

    fireEvent.click(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('1');
  });

  it('calls onDelete when delete button is clicked', () => {
    const onDelete = vi.fn();
    render(<TaskItem task={mockTask} onToggle={() => {}} onDelete={onDelete} />);

    fireEvent.click(screen.getByRole('button', { name: /delete/i }));
    expect(onDelete).toHaveBeenCalledWith('1');
  });
});
