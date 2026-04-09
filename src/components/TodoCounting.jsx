import { useContext, useEffect, useRef } from "react";
import { TodoContext } from "../context/TodoContext";
import gsap from "gsap";

const TodoCounting = () => {
  const { todos } = useContext(TodoContext);
  const progressRef = useRef(null);

  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  // GSAP animation
  useEffect(() => {
    if (progressRef.current) {
      gsap.to(progressRef.current, {
        width: `${percentage}%`,
        duration: 0.8,
        ease: "power2.out",
      });
    }
  }, [percentage]);

  return (
    <div className="mt-4 bg-gray-50 dark:bg-gray-800 p-4 rounded-2xl space-y-2 shadow-inner transition-colors duration-300">
      <div className="flex justify-between text-sm font-medium text-gray-600 dark:text-gray-200">
        <span>Total: {total}</span>
        <span className="text-green-600 dark:text-green-400">
          Completed: {completed}
        </span>
        <span className="text-red-500 dark:text-red-400">
          Pending: {pending}
        </span>
      </div>

      <div
        className="w-full bg-gray-200 dark:bg-gray-600 h-3 rounded-full overflow-hidden mt-2"
        aria-label={`Progress: ${percentage}% completed`}
      >
        <div
          ref={progressRef}
          className="h-full bg-blue-500 dark:bg-blue-400 transition-colors duration-300"
          style={{ width: "0%" }} // start from 0%, GSAP animates to target
        ></div>
      </div>

      <p className="text-xs text-right text-gray-500 dark:text-gray-300">
        {percentage}% done
      </p>
    </div>
  );
};

export default TodoCounting;
