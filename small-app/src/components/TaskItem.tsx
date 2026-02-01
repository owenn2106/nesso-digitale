import type { Task } from '../types/task';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const PRIORITY_VARIANT = {
  low: 'outline',
  medium: 'secondary',
  high: 'destructive',
} as const;

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg border ${
        task.completed ? 'bg-muted/50' : 'bg-card'
      }`}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <span
        className={`flex-1 ${
          task.completed ? 'line-through text-muted-foreground' : 'text-foreground'
        }`}
      >
        {task.title}
      </span>
      <Badge variant={PRIORITY_VARIANT[task.priority]} className="capitalize">
        {task.priority}
      </Badge>
      <Button
        variant="outline"
        size="sm"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete "${task.title}"`}
      >
        Delete
      </Button>
    </div>
  );
}
