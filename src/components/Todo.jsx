import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const Todo = ({ todo, handleEditTodo }) => {
  const { toggleTodo, deleteTodo } = useContext(TodoContext);

  return (
    <div className="md:flex items-center justify-between my-2 p-4 rounded-2xl shadow-sm hover:shadow-md transition bg-white dark:bg-gray-800">
      <div className="flex items-center gap-3 cursor-pointer mb-3 md:mb-0">
        <input
          type="checkbox"
          className="w-5 h-5 accent-blue-500"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />

        <p
          className={`font-medium ${
            todo.completed
              ? "line-through text-gray-400 dark:text-gray-500"
              : "text-gray-700 dark:text-gray-200"
          }`}
        >
          {todo.title}
        </p>

        <span className="text-xs text-blue-500">🏷️ {todo.date}</span>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => handleEditTodo(todo)}
          className="badge badge-warning badge-outline hover:bg-yellow-500 hover:text-white transition"
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => deleteTodo(todo.id)}
          className="badge badge-outline text-red-700 hover:bg-red-700 hover:text-white transition-all duration-200"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default Todo;
