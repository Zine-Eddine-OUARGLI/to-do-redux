import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "./tasksSlice";

export default function ListTask() {
  const { list, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredList =
    filter === "all"
      ? list
      : filter === "done"
      ? list.filter((t) => t.isDone)
      : list.filter((t) => !t.isDone);

  return (
    <div>
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => dispatch(setFilter("all"))}
          className={`px-4 py-2 rounded-full font-medium shadow transition ${
            filter === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-blue-100"
          }`}
        >
          All
        </button>
        <button
          onClick={() => dispatch(setFilter("done"))}
          className={`px-4 py-2 rounded-full font-medium shadow transition ${
            filter === "done"
              ? "bg-green-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-green-100"
          }`}
        >
          Done
        </button>
        <button
          onClick={() => dispatch(setFilter("not"))}
          className={`px-4 py-2 rounded-full font-medium shadow transition ${
            filter === "not"
              ? "bg-red-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-red-100"
          }`}
        >
          Not Done
        </button>
      </div>

      {filteredList.length === 0 ? (
        <p className="text-center text-gray-400 italic">No tasks</p>
      ) : (
        filteredList.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
}
