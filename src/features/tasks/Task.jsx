import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "./tasksSlice";
import { useState } from "react";

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.description);

  const handleEdit = () => {
    if (isEditing && text.trim()) {
      dispatch(editTask({ id: task.id, newDescription: text }));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div
      className={`flex items-center p-4 rounded-xl border mb-3 gap-4 shadow-sm transition hover:shadow-lg ${
        task.isDone ? "bg-green-50" : "bg-white"
      }`}
    >
      {isEditing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-2 rounded-lg flex-1 mr-2 shadow focus:outline-none focus:ring-2 focus:ring-blue-300"
          autoFocus
        />
      ) : (
        <>
          <input
            type="checkbox"
            checked={task.isDone}
            onChange={() => dispatch(toggleTask(task.id))}
            className="w-5 h-5 accent-blue-500 rounded-full border-2 border-gray-300 transition"
            aria-label={task.description}
          />
          <span
            onClick={() => dispatch(toggleTask(task.id))}
            className={`cursor-pointer flex-1 text-lg font-bold select-none ${
              task.isDone ? "line-through text-gray-400 " : "text-blue-500"
            }`}
          >
            {task.description}
          </span>
        </>
      )}
      <button
        onClick={handleEdit}
        className={`text-lg font-bold px-3 py-1 rounded-lg transition ${
          isEditing
            ? "bg-blue-500 text-white hover:bg-blue-600"
            : "bg-gray-100 text-blue-600 hover:bg-blue-100"
        } ml-2`}
      >
        {isEditing ? "Save" : "Edit"}
      </button>
    </div>
  );
}
