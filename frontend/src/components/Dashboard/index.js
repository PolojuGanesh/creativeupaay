import React, { useState, useEffect, useContext } from "react";
import { AppContext } from "../context";
import "./index.css";

// Default tasks
const defaultTasks = {
  todo: [
    {
      id: 1,
      title: "Brainstorming",
      desc: "Brainstorming brings team members’ diverse experience into play.",
      priority: "Low",
      category: "Work",
      dueDate: "2025-09-25",
      type: "low",
      comments: 12,
      files: 0,
      members: ["👤", "👤", "👤"],
    },
    {
      id: 2,
      title: "Research",
      desc: "User research helps you to create an optimal product for users.",
      priority: "High",
      category: "Urgent",
      dueDate: "2025-09-28",
      type: "high",
      comments: 10,
      files: 3,
      members: ["👤", "👤"],
    },
  ],
  progress: [
    {
      id: 3,
      title: "Wireframes",
      desc: "Low fidelity wireframes include the most basic content and visuals.",
      priority: "High",
      category: "Work",
      dueDate: "2025-09-30",
      type: "high",
      comments: 8,
      files: 2,
      members: ["👤", "👤"],
    },
  ],
  done: [
    {
      id: 4,
      title: "Design System",
      desc: "It just needs to adapt the UI from what you did before.",
      priority: "Completed",
      category: "Personal",
      dueDate: "2025-09-20",
      type: "completed",
      comments: 12,
      files: 15,
      members: ["👤"],
    },
  ],
};

const Dashboard = () => {
  const [tasks, setTasks] = useState(defaultTasks);
  const [newTask, setNewTask] = useState({
    title: "",
    desc: "",
    column: "todo",
  });
  const [filters, setFilters] = useState({
    category: "",
    priority: "",
    dueDate: "",
  });
  const { searchTerm } = useContext(AppContext);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title || !newTask.desc) return;

    const task = {
      id: Date.now(),
      title: newTask.title,
      desc: newTask.desc,
      priority: "Medium",
      category: "Work",
      dueDate: "2025-10-01",
      type: "low",
      comments: 0,
      files: 0,
      members: ["👤"],
    };

    setTasks({ ...tasks, [newTask.column]: [...tasks[newTask.column], task] });
    setNewTask({ title: "", desc: "", column: "todo" });
  };

  const applyFilters = (taskList) => {
    return taskList.filter((task) => {
      if (filters.category && task.category !== filters.category) return false;
      if (filters.priority && task.priority !== filters.priority) return false;
      if (filters.dueDate) {
        const today = new Date();
        const due = new Date(task.dueDate);
        if (filters.dueDate === "Upcoming" && due < today) return false;
        if (filters.dueDate === "Overdue" && due >= today) return false;
      }
      if (searchTerm) {
        const query = searchTerm.toLowerCase();
        if (
          !task.title.toLowerCase().includes(query) &&
          !task.desc.toLowerCase().includes(query)
        )
          return false;
      }
      return true;
    });
  };

  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <h1>Mobile App</h1>
      </div>

      <div className="filter-bar">
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="">All Categories</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Urgent">Urgent</option>
        </select>

        <select
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={filters.dueDate}
          onChange={(e) => setFilters({ ...filters, dueDate: e.target.value })}
        >
          <option value="">All Dates</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Overdue">Overdue</option>
        </select>
      </div>

      <form className="add-task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Task Title"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Task Description"
          value={newTask.desc}
          onChange={(e) => setNewTask({ ...newTask, desc: e.target.value })}
        />
        <select
          value={newTask.column}
          onChange={(e) => setNewTask({ ...newTask, column: e.target.value })}
        >
          <option value="todo">To Do</option>
          <option value="progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      <div className="task-board">
        {["todo", "progress", "done"].map((col) => (
          <div className="task-column" key={col}>
            <h3>
              {col === "todo"
                ? "To Do"
                : col === "progress"
                ? "On Progress"
                : "Done"}{" "}
              <span>{applyFilters(tasks[col]).length}</span>
            </h3>
            {applyFilters(tasks[col]).map((task) => (
              <div key={task.id} className={`task-card ${task.type}`}>
                <span className="priority">{task.priority}</span>
                <h4>{task.title}</h4>
                <p>{task.desc}</p>
                <p className="meta">
                  📅 {task.dueDate} | 📌 {task.category}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
};

export default Dashboard;
