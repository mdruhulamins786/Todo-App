import React, { useContext, useState } from "react";
import { TodoContext } from "../context/TodoContext";

const EditTodoModal = ({ open, onTodo, onShowModal }) => {
  const [text, setText] = useState(onTodo.title);

  const { editTodo } = useContext(TodoContext);

  const handleEditTodo = () => {
    editTodo(onTodo.id, text);
    onShowModal(false);
    setText("");
  };

  return (
    <>
      <dialog id={open} className="modal">
        <div className="modal-box bg-gray-900">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>

          <h3 className="font-bold mb-3 text-white">Edit Todo</h3>

          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="input input-bordered w-full mb-3 text-black"
          />
          <button className="btn btn-primary w-full" onClick={handleEditTodo}>
            Save Edit
          </button>
        </div>
      </dialog>
    </>
  );
};

export default EditTodoModal;
