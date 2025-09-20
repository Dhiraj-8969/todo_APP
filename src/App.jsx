import { useState, useEffect } from "react";
import Input from "./components/Input";
import DataItems from "./components/DataItems";
import WelcomeMsg from "./components/WelcomeMsg";

function App() {
  const [TodoItems, setTodoItems] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      setTodoItems(JSON.parse(savedTodos));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(TodoItems));
  }, [TodoItems]);

  const handelNewItem = (itemName, itemDueDate) => {
    const newTodoItems = [...TodoItems, { Work: itemName, date: itemDueDate }];
    setTodoItems(newTodoItems);
  };

  const handelDeleteItem = (todoItemName) => {
    const newTodoItem = TodoItems.filter(
      (Item) => Item.Work !== todoItemName
    );
    setTodoItems(newTodoItem);
  };

  const handelUpdateItem = (oldName, newName, newDate) => {
    const updatedTodos = TodoItems.map((item) =>
      item.Work === oldName
        ? { ...item, Work: newName, date: newDate }
        : item
    );
    setTodoItems(updatedTodos);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">✅ TODO App</h1>

      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-2xl">
        <Input onNewItem={handelNewItem} />
        {TodoItems.length === 0 ? (
          <WelcomeMsg />
        ) : (
          <DataItems
            dataitem={TodoItems}
            ondeleteClick={handelDeleteItem}
            onUpdateClick={handelUpdateItem}
          />
        )}
      </div>
    </div>
  );
}

export default App;
