import { useContext, useState, useRef, useEffect } from "react";
import { TodoContext } from "../context/TodoContext";
import EditTodoModal from "../ui/EditTodoModal";
import Todo from "./Todo";
import { gsap } from "gsap";

const TodoList = () => {
  const { todos } = useContext(TodoContext);
  const [showModal, setShowModal] = useState(false);
  const [editTodo, setEditTodo] = useState();
  const todoListRef = useRef(null);

  const open = "my_modal";

  const handleEditTodo = (todo) => {
    setEditTodo(todo);
    setShowModal(true);
    const modal = document.getElementById(open);
    if (modal) modal.showModal();

    // Modal animation
    gsap.fromTo(
      modal,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
    );
  };

  // Animate todo items when they mount or update
  useEffect(() => {
    if (todoListRef.current) {
      const items = todoListRef.current.children;
      gsap.fromTo(
        items,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: "power2.out" },
      );
    }
  }, [todos]);

  return (
    <>
      <div>
        {showModal && (
          <EditTodoModal
            open={open}
            onTodo={editTodo}
            onEditTodo={setEditTodo}
            onShowModal={setShowModal}
          />
        )}
      </div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-bold mb-2 badge badge-accent">
          {todos.length === 0 ? `Todos is Empty` : `All Todos: ${todos.length}`}
        </h2>
        {todos.length > 0 && (
          <button className="font-bold mb-2 badge badge-accent">
            Show All Todo
          </button>
        )}
      </div>
      <ul ref={todoListRef}>
        {todos.map((todo) => (
          <Todo key={todo.id} todo={todo} handleEditTodo={handleEditTodo} />
        ))}
      </ul>
    </>
  );
};

export default TodoList;
