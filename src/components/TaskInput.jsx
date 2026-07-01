import { useState } from "react";

const TaskInput = ({ addTask }) => {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === "") return;

    addTask(text);
    setText("");
  }
  return (
    <section className="flex items-center justify-center h-screen mx-3">
      <div className="flex text-center flex-col gap-y-8">
        <h1 className="text-4xl">
          What Do You Need To Do <span className="font-bold">Today</span> ?
        </h1>
        {/* <input placeholder="Enter Task" type="text" name="" id="" /> */}
        <form onSubmit={handleSubmit} className="flex justify-center items-center gap-3 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              type="text"
              placeholder="What do you need to do today?"
              className="flex-1 bg-white rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2.5 px-4 transition-all duration-200"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center text-white bg-indigo-500 hover:bg-indigo-600 active:scale-95 transition-all duration-250 rounded-lg px-6 py-2.5 font-medium shadow-sm"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
export default TaskInput;
