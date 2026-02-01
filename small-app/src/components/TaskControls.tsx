import type { FilterStatus, SortField, SortDirection } from '../types/task';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TaskControlsProps {
  status: FilterStatus;
  sortField: SortField;
  sortDirection: SortDirection;
  searchQuery: string;
  onStatusChange: (status: FilterStatus) => void;
  onSortFieldChange: (field: SortField) => void;
  onSortDirectionToggle: () => void;
  onSearchChange: (query: string) => void;
}

const STATUS_OPTIONS: FilterStatus[] = ['all', 'active', 'completed'];

export function TaskControls({
  status,
  sortField,
  sortDirection,
  searchQuery,
  onStatusChange,
  onSortFieldChange,
  onSortDirectionToggle,
  onSearchChange,
}: TaskControlsProps) {
  return (
    <div className="flex flex-col gap-3 mb-5">
      {/* Search */}
      <Input
        type="text"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search tasks..."
        aria-label="Search tasks"
      />

      <div className="flex justify-between items-center flex-wrap gap-3">
        {/* Filter Tabs */}
        <div className="flex gap-1">
          {STATUS_OPTIONS.map((s) => (
            <Button
              key={s}
              variant={status === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => onStatusChange(s)}
              className="capitalize"
            >
              {s}
            </Button>
          ))}
        </div>

        {/* Sort Controls */}
        <div className="flex gap-2 items-center">
          <Select
            value={sortField}
            onValueChange={(value) => onSortFieldChange(value as SortField)}
          >
            <SelectTrigger className="w-[100px]" size="sm" aria-label="Sort by">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="createdAt">Date</SelectItem>
              <SelectItem value="priority">Priority</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={onSortDirectionToggle}
            aria-label={`Sort ${sortDirection === 'asc' ? 'ascending' : 'descending'}`}
          >
            {sortDirection === 'asc' ? '↑ Asc' : '↓ Desc'}
          </Button>
        </div>
      </div>
    </div>
  );
}
