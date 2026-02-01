import { useState, useCallback } from 'react';
import type { TaskFilters, FilterStatus, SortField, SortDirection } from '../types/task';

const DEFAULT_FILTERS: TaskFilters = {
  status: 'all',
  sortField: 'createdAt',
  sortDirection: 'desc',
  searchQuery: '',
};

export function useTaskFilters(initialFilters: Partial<TaskFilters> = {}) {
  const [filters, setFilters] = useState<TaskFilters>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });

  const setStatus = useCallback((status: FilterStatus) => {
    setFilters((prev) => ({ ...prev, status }));
  }, []);

  const setSortField = useCallback((sortField: SortField) => {
    setFilters((prev) => ({ ...prev, sortField }));
  }, []);

  const setSortDirection = useCallback((sortDirection: SortDirection) => {
    setFilters((prev) => ({ ...prev, sortDirection }));
  }, []);

  const setSearchQuery = useCallback((searchQuery: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }));
  }, []);

  const toggleSortDirection = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      sortDirection: prev.sortDirection === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  return {
    filters,
    setStatus,
    setSortField,
    setSortDirection,
    setSearchQuery,
    toggleSortDirection,
  };
}
