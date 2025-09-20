import { useState } from "react";
import { BiAddToQueue } from "react-icons/bi";

function Input({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleAddButtonClicked = () => {
    if (!todoName.trim()) return;
    onNewItem(todoName, dueDate);
    setTodoName("");
    setDueDate("");
  };

  return (
    <div className="flex items-center gap-4 mb-6">
      <input
        type="text"
        placeholder="Enter Todo here..."
        value={todoName}
        onChange={(e) => setTodoName(e.target.value)}
        className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="button"
        onClick={handleAddButtonClicked}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-1"
      >
        <BiAddToQueue size={20} /> Add
      </button>
    </div>
  );
}

export default Input;
