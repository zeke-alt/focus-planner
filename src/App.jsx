import { useState } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./index.css";

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(text) {
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text,
        completed: false,
      },
    ]);
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function clearCompleted() {
    setTasks(tasks.filter((task) => !task.completed));
  }

  return (
    <div className="mx-auto w-50 mt-20 p-4">
      <TaskInput addTask={addTask} />

      <TaskList tasks={tasks} toggleTask={toggleTask} />

      {tasks.some((task) => task.completed) && (
        <button
          onClick={clearCompleted}
          className="mt-4 text-sm text-gray-500 hover:text-red-700"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}

export default App;
