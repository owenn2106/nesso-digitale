import { useState } from 'react';
import type { Priority } from '../types/task';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TaskFormProps {
  onAddTask: (title: string, priority: Priority) => void;
}

const PRIORITIES: Priority[] = ['low', 'medium', 'high'];

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask(title, priority);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <Input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        aria-label="Task title"
        className="flex-1"
      />
      <Select
        value={priority}
        onValueChange={(value) => setPriority(value as Priority)}
        aria-label="Task priority"
      >
        <SelectTrigger className="w-[120px]" aria-label="Task priority">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {PRIORITIES.map((p) => (
            <SelectItem key={p} value={p}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button type="submit">Add Task</Button>
    </form>
  );
}
