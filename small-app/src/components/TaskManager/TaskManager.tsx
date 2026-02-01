import { useTaskManager } from '../../hooks/useTaskManager';
import { useTaskFilters } from '../../hooks/useTaskFilters';
import { useFilteredTasks } from '../../hooks/useFilteredTasks';
import { TaskHeader } from '../TaskHeader';
import { TaskControls } from '../TaskControls';
import { TaskForm } from '../TaskForm';
import { TaskList } from '../TaskList';

export function TaskManager() {
  const { tasks, addTask, toggleTask, deleteTask } = useTaskManager();
  const {
    filters,
    setStatus,
    setSortField,
    toggleSortDirection,
    setSearchQuery,
  } = useTaskFilters();
  const { filteredTasks, stats } = useFilteredTasks(tasks, filters);

  return (
    <div className="max-w-[600px] mx-auto px-5 py-10">
      <TaskHeader stats={stats} />
      <TaskForm onAddTask={addTask} />
      <TaskControls
        status={filters.status}
        sortField={filters.sortField}
        sortDirection={filters.sortDirection}
        searchQuery={filters.searchQuery}
        onStatusChange={setStatus}
        onSortFieldChange={setSortField}
        onSortDirectionToggle={toggleSortDirection}
        onSearchChange={setSearchQuery}
      />
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
}
