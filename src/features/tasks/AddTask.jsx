import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "./tasksSlice";

export default function AddTask() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch(addTask(input));
    setInput("");
  };

  return (
    <div className="flex gap-3 mb-8">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
        className="border border-gray-300 p-3 flex-1 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
      />
      <button
        onClick={handleAdd}
        className="bg-gradient-to-r from-blue-500 to-green-400 text-white px-6 py-2 rounded-lg shadow hover:from-blue-600 hover:to-green-500 transition font-semibold"
      >
        Add
      </button>
    </div>
  );
}
