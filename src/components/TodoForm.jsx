import React from "react";
import { useState } from "react";
import { useTodo } from "../contexts";

const TodoForm = () => {
  const [todo, setTodo] = useState("");
  const [title, setTitle] = useState("");

  const { addTodo } = useTodo();

  const add = (e) => {
    e.preventDefault();
    if (!todo) return;
    addTodo({ id: Date.now(), title: title, todo: todo, completed: false });
    setTodo("");
    setTitle("");
  };
  return (
    <div>
      <form className="" onSubmit={add}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-black/10 rounded-lg px-3 outline-none duration-150 bg-white/20 py-1.5 my-2"
        />
        <div className="flex">
          <input
            type="text"
            placeholder="Write Todo..."
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
          />
          <button
            type="submit"
            className="rounded-r-lg px-3 py-1 bg-green-600 text-white font-bold shrink-0">
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
