export type Priority = 'low' | 'medium' | 'high';
export type FilterStatus = 'all' | 'active' | 'completed';
export type SortField = 'createdAt' | 'priority';
export type SortDirection = 'asc' | 'desc';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
}

export interface TaskFilters {
  status: FilterStatus;
  sortField: SortField;
  sortDirection: SortDirection;
  searchQuery: string;
}
