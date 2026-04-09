import { useState, useRef, useEffect, useContext } from "react";
import { gsap } from "gsap";
import { TodoContext } from "../context/TodoContext";
import { toast } from "react-toastify";

const TodoInput = () => {
  const { addTodo } = useContext(TodoContext);

  const [show, setShow] = useState(false);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);
  const [date, setDate] = useState("");

  const formRef = useRef(null);

  useEffect(() => {
    if (formRef.current) {
      if (show) {
        gsap.fromTo(
          formRef.current,
          { height: 0, opacity: 0 },
          { height: "auto", opacity: 1, duration: 0.4 },
        );
      } else {
        gsap.to(formRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.3,
        });
      }
    }
  }, [show]);

  const formatDate = (inputDate) => {
    const d = inputDate ? new Date(inputDate) : new Date();
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleAddTodo = () => {
    if (!text.trim() || !date)
      return toast.error(!text ? "Write todo task" : "Write todo date");

    if (text.length > 12)
      return toast.error("Text cannot exceed 12 characters");

    addTodo({
      id: crypto.randomUUID(),
      title: text,
      rawDate: date,
      date: formatDate(date),
      completed: checked,
    });

    toast.success("Todo added ✅");
    setText("");
    setChecked(false);
    setDate("");
    setShow(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-3xl p-6 space-y-5 max-w-xl mx-auto mt-10 transition-colors duration-500">
      <h2 className="text-2xl font-bold text-center text-gray-700 dark:text-gray-100">
        📝 Todo App
      </h2>

      {/* Input */}
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onFocus={() => setShow(true)}
        placeholder="Write your task..."
        className="w-full px-5 py-3 rounded-2xl bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-colors duration-300"
      />

      {/* Animated Form */}
      <div
        ref={formRef}
        className="overflow-hidden space-y-4"
        style={{ height: 0, opacity: 0 }}
      >
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <label className="flex items-center gap-2 cursor-pointer text-gray-600 dark:text-gray-200">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              className="w-5 h-5 accent-blue-500"
            />
            <span className="font-medium">Completed</span>
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-colors duration-300"
          />
        </div>

        <button
          onClick={handleAddTodo}
          className="w-full py-3 rounded-2xl font-semibold bg-blue-500 hover:bg-blue-600 text-white transition-colors duration-300"
        >
          Add Todo
        </button>
      </div>
    </div>
  );
};

export default TodoInput;
