import TaskCard from "./taskCard";

function TaskList({
  tasks,
  onToggleStatus,
  onEdit,
  onDelete,
  onSelect,
  selectedTaskId,
}) {
  const high = tasks.filter((t) => t.priority === "high");
  const medium = tasks.filter((t) => t.priority === "medium");
  const low = tasks.filter((t) => t.priority === "low");

  const renderColumn = (label, items, className) => (
    <div className={`priority-column ${className}`}>
      <div className="priority-header">{label}</div>
      {items.length === 0 ? (
        <p className="priority-empty">No tasks</p>
      ) : (
        <ul className="task-list">
          {items.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              active={selectedTaskId === task._id}
              onToggleStatus={onToggleStatus}
              onEdit={onEdit}
              onDelete={onDelete}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div className="priority-board">
      {renderColumn("High Priority", high, "priority-high-col")}
      {renderColumn("Medium Priority", medium, "priority-medium-col")}
      {renderColumn("Low Priority", low, "priority-low-col")}
    </div>
  );
}

export default TaskList;
