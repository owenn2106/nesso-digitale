interface TaskHeaderProps {
  stats: {
    total: number;
    completed: number;
    active: number;
  };
}

export function TaskHeader({ stats }: TaskHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-foreground mb-2">
        Task Manager
      </h1>
      <div className="flex gap-4 text-sm text-muted-foreground">
        <span>{stats.total} total</span>
        <span>{stats.active} active</span>
        <span>{stats.completed} completed</span>
      </div>
    </div>
  );
}
