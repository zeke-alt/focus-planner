function TaskItem({ task, toggleTask }) {
  return (
    <li
      onClick={() => toggleTask(task.id)}
      className={`cursor-pointer flex items-center px-4 py-2 rounded-lg border
        ${
          task.completed
            ? "line-through text-gray-400 bg-gray-100"
            : "bg-white hover:bg-gray-50"
        }`}
    >
      {task.text}
    </li>
  );
}

export default TaskItem;
