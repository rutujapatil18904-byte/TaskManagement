import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Kanban() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks"); // fetch all tasks
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Group tasks by status
  const todo = tasks.filter((t) => t.status === "todo");
  const inProgress = tasks.filter((t) => t.status === "in-progress");
  const done = tasks.filter((t) => t.status === "done");

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Kanban Board</h1>
        <Link
          to="/"
          className="bg-blue-500 px-5 py-2 rounded-xl hover:bg-blue-600"
        >
          Back to Dashboard
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Column title="Todo" tasks={todo} />
        <Column title="In Progress" tasks={inProgress} />
        <Column title="Done" tasks={done} />
      </div>
    </div>
  );
}

// Simple Column component
function Column({ title, tasks }) {
  return (
    <div className="bg-gray-800 p-4 rounded-2xl min-h-[300px]">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-400">No tasks</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id} className="bg-gray-700 p-3 rounded mb-3">
            <h3 className="font-semibold">{task.title}</h3>
            <p className="text-gray-300">{task.description}</p>
            <p className="text-gray-400 text-sm">Priority: {task.priority}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Kanban;