function TaskCard({
  task,
  active,
  onToggleStatus,
  onEdit,
  onDelete,
  onSelect,
}) {
  const handleToggle = (e) => {
    e.stopPropagation();
    onToggleStatus(task);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(task);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete(task._id);
  };

  const handleSelect = () => onSelect(task._id);

  const handlePriorityChange = (e) => {
    e.stopPropagation();
    const newPriority = e.target.value;
    onEdit({ ...task, priority: newPriority });
  };

  return (
    <li
      className={`task-card priority-${task.priority} ${
        active ? "task-card-active" : ""
      }`}
      onClick={handleSelect}
    >
      <div className="task-title">{task.title}</div>

      <div className="task-meta">
        Status: {task.status} <br />
        Priority: {task.priority}
        <select
          className="priority-select-inline"
          value={task.priority}
          onChange={handlePriorityChange}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <br />
        Due:{" "}
        {task.dueDate ? new Date(task.dueDate).toDateString() : "No due date"}
      </div>

      <div className="task-card-actions">
        <button className="status-btn" onClick={handleToggle}>
          {task.status === "pending" ? "Mark Completed" : "Mark Pending"}
        </button>

        <button type="button" className="secondary-btn" onClick={handleEdit}>
          Edit
        </button>

        <button
          type="button"
          className="danger-btn"
          onClick={handleDeleteClick}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskCard;
