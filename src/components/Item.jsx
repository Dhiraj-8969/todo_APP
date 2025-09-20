import { useState } from "react";
import { MdDelete } from "react-icons/md";

function Item({ task, date, ondeleteClick, onUpdateClick }) {
  const [isEdit, setIsEdit] = useState(false);
  const [editedTask, setEditedTask] = useState(task);
  const [editedDate, setEditedDate] = useState(date);

  const handleSaveClick = () => {
    onUpdateClick(task, editedTask, editedDate);
    setIsEdit(false);
  };

  return (
    <div className="flex items-center justify-between gap-4 p-3 border-b">
      {/* Task */}
      <div className="w-1/3">
        {isEdit ? (
          <input
            type="text"
            value={editedTask}
            onChange={(e) => setEditedTask(e.target.value)}
            className="w-full px-2 py-1 border rounded-lg"
          />
        ) : (
          <span className="text-gray-800">{task}</span>
        )}
      </div>

      {/* Date */}
      <div className="w-1/3">
        {isEdit ? (
          <input
            type="date"
            value={editedDate}
            onChange={(e) => setEditedDate(e.target.value)}
            className="w-full px-2 py-1 border rounded-lg"
          />
        ) : (
          <span className="text-gray-500">{date}</span>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => ondeleteClick(task)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
        >
          <MdDelete />
        </button>

        {isEdit ? (
          <button
            onClick={handleSaveClick}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}

export default Item;
