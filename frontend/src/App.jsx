import { useEffect, useState } from "react";
import {
  fetchTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} from "./api/taskApi";
import TaskForm from "./components/TaskForm";
import SearchFilterBar from "./components/SearchFilterBar";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const getErrorMessage = (err, fallback) => {
    return err?.response?.data?.error || err?.message || fallback;
  };

  const loadTasks = async (currentSearch = search, currentFilter = filter) => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchTasks({
        search: currentSearch,
        filter: currentFilter,
      });
      setTasks(data);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Could not load tasks. Make sure the backend server is running."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTasks(search, filter);
    }, 250);

    return () => clearTimeout(timer);
  }, [search, filter]);

  const handleAddTask = async (taskData) => {
    try {
      setIsSubmitting(true);
      setError("");
      const created = await createTask(taskData);

      // Only add directly to current list if it matches active filter/search
      const matchesFilter = filter !== "completed";
      const matchesSearch =
        !search.trim() ||
        created.title.toLowerCase().includes(search.trim().toLowerCase()) ||
        (created.description || "")
          .toLowerCase()
          .includes(search.trim().toLowerCase());

      if (matchesFilter && matchesSearch) {
        setTasks((prev) => [created, ...prev]);
      }
      return true;
    } catch (err) {
      setError(getErrorMessage(err, "Failed to create task."));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (id, completed) => {
    try {
      setError("");
      const updated = await updateTaskStatus(id, completed);

      setTasks((prev) => {
        const nextList = prev.map((t) => (t._id === id ? updated : t));
        if (filter === "completed") return nextList.filter((t) => t.completed);
        if (filter === "pending") return nextList.filter((t) => !t.completed);
        return nextList;
      });
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update task status."));
    }
  };

  const handleUpdateTask = async (id, updatedData) => {
    try {
      setError("");
      const updated = await updateTask(id, updatedData);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      return true;
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update task."));
      return false;
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError("");
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete task."));
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>To-Do List</h1>
        <p>Manage your daily tasks seamlessly</p>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="close-btn"
              onClick={() => setError("")}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        <TaskForm onAddTask={handleAddTask} isSubmitting={isSubmitting} />

        <SearchFilterBar
          search={search}
          onSearchChange={setSearch}
          filter={filter}
          onFilterChange={setFilter}
        />

        <TaskList
          tasks={tasks}
          loading={loading}
          onToggleStatus={handleToggleStatus}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
      </main>
    </div>
  );
}

export default App;
