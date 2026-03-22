import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");
  const [editId, setEditId] = useState(null);

  // Stats
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
  });

  // Filters & Pagination
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get(
        `/tasks?status=${statusFilter}&priority=${priorityFilter}&page=${page}&limit=5`
      );
      setTasks(res.data.tasks || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  // Fetch stats
  const fetchStats = async () => {
    try {
      const res = await API.get("/tasks/stats");
      setStats(res.data || {});
    } catch (err) {
      console.error(err);
    }
  };

  // Add or update task
  const handleAddOrUpdateTask = async () => {
    if (!title || !description) {
      alert("Please enter title and description");
      return;
    }

    try {
      if (editId) {
        await API.put(`/tasks/${editId}`, { title, description, dueDate, status, priority });
      } else {
        await API.post("/tasks", { title, description, dueDate, status, priority });
      }

      // Reset form
      setTitle("");
      setDescription("");
      setDueDate("");
      setStatus("todo");
      setPriority("medium");
      setEditId(null);

      fetchTasks();
      fetchStats();
    } catch (err) {
      console.error(err);
      alert("Failed to save task");
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
      fetchStats();
    } catch (err) {
      console.error(err);
      alert("Failed to delete task");
    }
  };

  // Mark task as done
  const handleMarkDone = async (id) => {
    try {
      await API.put(`/tasks/${id}`, { status: "done" });
      fetchTasks();
      fetchStats();
    } catch (err) {
      console.error(err);
      alert("Failed to update task");
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditId(task._id);
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(task.dueDate?.slice(0, 10) || "");
    setStatus(task.status);
    setPriority(task.priority);
  };

  // Auth + fetch tasks
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      window.location.href = "/login";
    } else {
      fetchTasks();
      fetchStats();
    }
  }, [statusFilter, priorityFilter, page]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Task Management</h1>
        <div className="flex gap-3">
          <Link
            to="/kanban"
            className="bg-purple-500 px-5 py-2 rounded-xl hover:bg-purple-600"
          >
            Go to Kanban
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 px-5 py-2 rounded-xl hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {["total", "completed", "pending", "overdue"].map((key) => (
          <div key={key} className="bg-gray-800 p-5 rounded-2xl">
            <p className="capitalize text-gray-400">{key}</p>
            <h2 className="text-3xl font-bold">{stats[key] || 0}</h2>
          </div>
        ))}
      </div>

      {/* FILTERS */}
      <div className="flex gap-4 mb-6">
        <select
          className="p-2 rounded bg-gray-800"
          value={statusFilter}
          onChange={(e) => {
            setPage(1);
            setStatusFilter(e.target.value);
          }}
        >
          <option value="">All Status</option>
          <option value="todo">Todo</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          className="p-2 rounded bg-gray-800"
          value={priorityFilter}
          onChange={(e) => {
            setPage(1);
            setPriorityFilter(e.target.value);
          }}
        >
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* ADD / EDIT TASK FORM */}
      <div className="bg-gray-800 p-5 rounded-2xl mb-8 space-y-3">
        <input
          className="w-full p-3 rounded bg-gray-700"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full p-3 rounded bg-gray-700"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="date"
          className="w-full p-3 rounded bg-gray-700"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <div className="flex gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-gray-700 p-3 rounded w-1/2"
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="bg-gray-700 p-3 rounded w-1/2"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <button
          onClick={handleAddOrUpdateTask}
          className="bg-blue-500 px-5 py-2 rounded-xl w-full"
        >
          {editId ? "Update Task" : "Add Task"}
        </button>
      </div>

      {/* TASK LIST */}
      {loading ? (
        <p className="text-center text-gray-400">Loading tasks...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {tasks.length === 0 ? (
            <p>No tasks found</p>
          ) : (
            tasks.map((task) => (
              <div key={task._id} className="bg-gray-800 p-5 rounded-2xl">
                <h3 className="text-lg font-semibold">{task.title}</h3>
                <p className="text-gray-400">{task.description}</p>
                <p className="mt-2">Status: {task.status}</p>
                <p>Priority: {task.priority}</p>
                <div className="flex gap-2 mt-3">
                  {task.status !== "done" && (
                    <button
                      onClick={() => handleMarkDone(task._id)}
                      className="bg-green-500 px-3 py-1 rounded"
                    >
                      Done
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="bg-red-500 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => handleEdit(task)}
                    className="text-blue-400 px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* PAGINATION */}
      <div className="flex justify-center mt-6 gap-3">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="bg-gray-700 px-3 py-1 rounded"
        >
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
          className="bg-gray-700 px-3 py-1 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Dashboard;