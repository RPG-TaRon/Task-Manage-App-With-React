import type {
  TaskFilterProps,
  TaskPriority,
  TaskStatus,
} from "../../types";

function TaskFilter({ onFilterChange }: TaskFilterProps) {
  function handleStatusChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;

    onFilterChange({
      status: value === "all" ? undefined : (value as TaskStatus),
    });
  }

  function handlePriorityChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;

    onFilterChange({
      priority: value === "all" ? undefined : (value as TaskPriority),
    });
  }

  return (
    <section className="filters">
      <select onChange={handleStatusChange}>
        <option value="all">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select onChange={handlePriorityChange}>
        <option value="all">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </section>
  );
}

export default TaskFilter;