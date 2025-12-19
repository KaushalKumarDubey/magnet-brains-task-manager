import { useEffect, useState } from "react";
import api from "../api/axios";
import TaskList from "./taskList";
import TaskDetails from "./taskDetails";
import "./task.css";

function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("low");
  const [editingTaskId, setEditingTaskId] = useState(null);

  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5;

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const res = await api.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` },
        params: { page, limit },
      });

      let list = [];
      if (Array.isArray(res.data)) {
        list = res.data;
      } else if (Array.isArray(res.data.tasks)) {
        list = res.data.tasks;
      } else if (Array.isArray(res.data.data)) {
        list = res.data.data;
      }

      setTasks(list);

      if (typeof res.data.totalPages === "number") {
        setTotalPages(res.data.totalPages);
      } else if (typeof res.data.pages === "number") {
        setTotalPages(res.data.pages);
      } else {
        setTotalPages(1);
      }
    } catch (err) {
      console.error(err);
      setTasks([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [page]);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("low");
    setEditingTaskId(null);
  };

  const handleCreateOrUpdate = async () => {
    if (!title || !dueDate) {
      alert("Title and Due Date are required");
      return;
    }

    const payload = { title, description, dueDate, priority };

    try {
      if (editingTaskId) {
        await api.put(`/tasks/${editingTaskId}`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await api.post("/tasks", payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      resetForm();
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert("Failed to save task");
    }
  };

  const startEdit = (task) => {
    setEditingTaskId(task._id);
    setTitle(task.title || "");
    setDescription(task.description || "");
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
    setPriority(task.priority || "low");
  };

  const handleDelete = async (taskId) => {
    const ok = window.confirm("Are you sure you want to delete this task?");
    if (!ok) return;

    try {
      await api.delete(`/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTasks((prev) => prev.filter((t) => t._id !== taskId));

      if (selectedTaskId === taskId) {
        setSelectedTaskId(null);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete task");
    }
  };

  const toggleStatus = async (task) => {
    try {
      const newStatus = task.status === "pending" ? "completed" : "pending";

      await api.patch(
        `/tasks/${task._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTasks((prev) =>
        prev.map((t) => (t._id === task._id ? { ...t, status: newStatus } : t))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  if (loading) {
    return <p className="loading">Loading tasks...</p>;
  }

  return (
    <div className="tasks-page">
      {}
      <div className="task-form">
        <h3>{editingTaskId ? "Edit Task" : "Create Task"}</h3>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <div className="task-form-actions">
          <button onClick={handleCreateOrUpdate}>
            {editingTaskId ? "Update Task" : "Add Task"}
          </button>
          {editingTaskId && (
            <button type="button" className="secondary-btn" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {}
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet.</p>
      ) : (
        <>
          <div className="tasks-layout">
            <TaskList
              tasks={tasks}
              onToggleStatus={toggleStatus}
              onEdit={startEdit}
              onDelete={handleDelete}
              onSelect={setSelectedTaskId}
              selectedTaskId={selectedTaskId}
            />

            <TaskDetails taskId={selectedTaskId} />
          </div>

          {}
          <div className="pagination">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            >
              Prev
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TasksPage;
