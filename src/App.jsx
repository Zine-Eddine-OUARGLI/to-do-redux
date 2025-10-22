import AddTask from "./features/tasks/AddTask";
import ListTask from "./features/tasks/ListTask";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-green-100">
      <div className="w-full max-w-lg mx-auto p-8 bg-white shadow-2xl rounded-2xl border border-gray-100">
        <h1 className="text-3xl font-extrabold text-center mb-8 text-blue-700 tracking-tight drop-shadow">
          📝 ToDo App
        </h1>
        <AddTask />
        <ListTask />
      </div>
    </div>
  );
}
