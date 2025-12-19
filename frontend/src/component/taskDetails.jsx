import { useEffect, useState } from "react";
import api from "../api/axios";

function TaskDetails({ taskId }) {
  const [task, setTask] = useState(null);

  useEffect(() => {
    if (!taskId) {
      setTask(null);
      return;
    }

    const token = localStorage.getItem("token");

    const fetchTask = async () => {
      try {
        const res = await api.get(`/tasks/${taskId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTask(res.data);
      } catch (err) {
        console.error(err);
        setTask(null);
      }
    };

    fetchTask();
  }, [taskId]);

  if (!taskId) {
    return (
      <div className="task-details">
        <h3>Task Details</h3>
        <p>Select a task to view details.</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="task-details">
        <h3>Task Details</h3>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="task-details">
      <h3>Task Details</h3>
      <p>
        <strong>Title:</strong> {task.title}
      </p>
      <p>
        <strong>Description:</strong> {task.description || "No description"}
      </p>
      <p>
        <strong>Status:</strong> {task.status}
      </p>
      <p>
        <strong>Priority:</strong> {task.priority}
      </p>
      <p>
        <strong>Due:</strong>{" "}
        {task.dueDate ? new Date(task.dueDate).toDateString() : "No due date"}
      </p>
    </div>
  );
}

export default TaskDetails;
