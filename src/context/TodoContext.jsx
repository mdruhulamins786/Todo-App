import { createContext, useState, useMemo } from "react";
import { toast } from "react-toastify";
import Todo from "../components/Todo";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([
    {
      id: crypto.randomUUID(),
      title: "Buy groceries",
      date: "07-04-2026",
      completed: false,
    },
    {
      id: crypto.randomUUID(),
      title: "Walk dog",
      date: "08-04-2026",
      completed: false,
    },
    {
      id: crypto.randomUUID(),
      title: "Call mom",
      date: "09-04-2026",
      completed: false,
    },
  ]);

  //state
  const [selectedDate, setSelectedDate] = useState(null);
  const [editTodoToggle, setEditTodoToggle] = useState(false);

  // selectedDate
  const filteredTodos = useMemo(() => {
    return selectedDate
      ? todos.filter((todo) => todo.date === selectedDate)
      : todos;
  }, [todos, selectedDate]);

  // Add todo
  const addTodo = (newTodo) => {
    setTodos((prev) => [...prev, newTodo]);
    toast.success("Todo successfully added!");
  };

  // Edit todo
  const editTodo = (id, updatedText) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, title: updatedText } : todo,
    );
    setTodos(updatedTodos);
    toast.success("Successfully updated todo!");
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    toast.info("🗑️ Todo deleted");
  };

  // Completed todo toggle
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  return (
    <TodoContext.Provider
      value={{
        todos: filteredTodos,
        selectedDate,
        onDateSelect: setSelectedDate,
        setTodos,
        addTodo,
        deleteTodo,
        toggleTodo,
        editTodo,
        editTodoToggle,
        setEditTodoToggle,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
