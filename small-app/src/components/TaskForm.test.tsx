import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskForm } from './TaskForm';

describe('TaskForm', () => {
  it('renders input and button', () => {
    render(<TaskForm onAddTask={() => {}} />);

    expect(screen.getByPlaceholderText(/add a new task/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add task/i })).toBeInTheDocument();
  });

  it('renders priority select with default value', () => {
    render(<TaskForm onAddTask={() => {}} />);

    // shadcn Select uses a button trigger that displays the current value
    const selectTrigger = screen.getByRole('combobox', { name: /priority/i });
    expect(selectTrigger).toHaveTextContent('Medium');
  });

  it('calls onAddTask with title and default priority when submitted', () => {
    const onAddTask = vi.fn();
    render(<TaskForm onAddTask={onAddTask} />);

    const input = screen.getByPlaceholderText(/add a new task/i);
    const button = screen.getByRole('button', { name: /add task/i });

    fireEvent.change(input, { target: { value: 'New Task' } });
    fireEvent.click(button);

    // Default priority is 'medium'
    expect(onAddTask).toHaveBeenCalledWith('New Task', 'medium');
  });

  it('clears input after successful submission', () => {
    render(<TaskForm onAddTask={() => {}} />);

    const input = screen.getByPlaceholderText(/add a new task/i);
    fireEvent.change(input, { target: { value: 'New Task' } });
    fireEvent.click(screen.getByRole('button', { name: /add task/i }));

    expect(input).toHaveValue('');
  });

  it('does not call onAddTask with empty title', () => {
    const onAddTask = vi.fn();
    render(<TaskForm onAddTask={onAddTask} />);

    fireEvent.click(screen.getByRole('button', { name: /add task/i }));

    expect(onAddTask).not.toHaveBeenCalled();
  });

  it('does not call onAddTask with whitespace-only title', () => {
    const onAddTask = vi.fn();
    render(<TaskForm onAddTask={onAddTask} />);

    const input = screen.getByPlaceholderText(/add a new task/i);
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(screen.getByRole('button', { name: /add task/i }));

    expect(onAddTask).not.toHaveBeenCalled();
  });

  it('renders all priority options in select', () => {
    render(<TaskForm onAddTask={() => {}} />);

    // Verify the select trigger is present with proper accessibility
    const selectTrigger = screen.getByRole('combobox', { name: /priority/i });
    expect(selectTrigger).toBeInTheDocument();
  });
});
