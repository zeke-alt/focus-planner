import TaskItem from "./TaskItem";

function TaskList({ tasks, toggleTask }) {
  if (tasks.length === 0) {
    return (
      <p className="text-gray-400 text-sm">
        Nothing planned yet. Today is light.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
