import { useEffect, useState } from "react";
import "./App.css";
import { TodoProvider } from "./contexts/index";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/todoItem";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    console.log(todo);

    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos(
      (prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))

      // prev.map((eachTodo) => {
      //   if (eachTodo.id === id) {
      //     todo;
      //   } else {
      //     eachTodo;
      //   }
      // })
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed } //Toggling the todo Status
          : prevTodo
      )
    );
  };

  useEffect(() => {
    const Todos = JSON.parse(localStorage.getItem("todos-context"));
    if (Todos && Todos.length > 0) setTodos(Todos);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos-context", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="bg-[#17253a] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">
            <TodoForm />
          </div>

          <div className="flex flex-wrap gap-y-3">
            {todos.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItem todo={todo}></TodoItem>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
