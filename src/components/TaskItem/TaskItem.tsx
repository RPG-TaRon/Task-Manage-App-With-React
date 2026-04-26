import type { TaskItemProps, TaskStatus } from "../../types";

function TaskItem({ task, onStatusChange, onDelete }: TaskItemProps) {
  function handleStatusChange(event: React.ChangeEvent<HTMLSelectElement>) {
    onStatusChange(task.id, event.target.value as TaskStatus);
  }

  return (
    <article className={`task-item ${task.status} ${task.priority}`}>
      <div>
        <h2>{task.title}</h2>
        <p>{task.description}</p>

        <div className="task-details">
          <span className={`priority ${task.priority}`}>
            Priority: {task.priority}
          </span>

          <span>Due: {task.dueDate}</span>
        </div>
      </div>

      <div className="task-actions">
        <select value={task.status} onChange={handleStatusChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </article>
  );
}

export default TaskItem;