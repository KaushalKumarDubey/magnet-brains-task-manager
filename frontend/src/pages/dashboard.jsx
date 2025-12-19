import TasksPage from "../component/taskPage";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <h2>Your Tasks</h2>
      <TasksPage />
    </div>
  );
}

export default Dashboard;
