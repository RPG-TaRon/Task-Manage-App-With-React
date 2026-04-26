import { useState } from "react";
import TaskList from "./components/TaskList/TaskList";
import TaskFilter from "./components/TaskFilter/TaskFilter";
import type { Task, TaskPriority, TaskStatus } from "./types";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Find the One piece",
      description: "Search the Grand Line for the legendary treasure.",
      status: "pending",
      priority: "high",
      dueDate: "2026-12-31",
    },
    {
      id: "2",
      title: "Become a Super Saiyan",
      description: "Train hard to achieve the ultimate transformation.",
      status: "in-progress",
      priority: "medium",
      dueDate: "2026-10-01",
    },
    {
      id: "3",
      title: "Free Gojo Satoru",
      description: "Defeat the cursed spirits and break Gojo's prison.",
      status: "completed",
      priority: "low",
      dueDate: "2026-05-01",
    },
  ]);

  const [filters, setFilters] = useState<{
    status?: TaskStatus;
    priority?: TaskPriority;
  }>({});

  function handleStatusChange(taskId: string, newStatus: TaskStatus) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }

  function handleDelete(taskId: string) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );
  }

  function handleFilterChange(newFilters: {
    status?: TaskStatus;
    priority?: TaskPriority;
  }) {
    setFilters((previousFilters) => ({
      ...previousFilters,
      ...newFilters,
    }));
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = filters.status
      ? task.status === filters.status
      : true;

    const matchesPriority = filters.priority
      ? task.priority === filters.priority
      : true;

    return matchesStatus && matchesPriority;
  });

  return (
    <main className="app">
      <h1>Task Manager</h1>

      <TaskFilter onFilterChange={handleFilterChange} />

      <TaskList
        tasks={filteredTasks}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </main>
  );
}

export default App;