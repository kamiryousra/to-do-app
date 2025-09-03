import React, { useState } from "react";
import Header from "./Compenents/Header";
import InputBox from "./Compenents/InputBox";
import TodoList from "./Compenents/ToDolist";

export default function TodoApp() {
  const [theme, setTheme] = useState(false); 

  const toggleTheme = () => {
    setTheme(!theme);
  };
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  // function to add new todo
  const addTodo = (text) => {
    if (text.trim() === "") return; // prevent empty todos
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  // filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // all
  });

  return (
    <div
      className={`min-h-screen flex flex-col items-center py-12 transition-colors duration-500 ${
        theme
          ? "bg-gradient-to-r from-blue-800 via-purple-700 to-pink-600"
          : "bg-gradient-to-r from-blue-900 via-black via-green-900 to-black "
      }`}
    >
      {/* Header */}
      <Header theme={theme} toggleTheme={toggleTheme} />

      {/* Input box */}

      <InputBox addTodo={addTodo} />
      {/* Todo list */}
      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        setFilter={setFilter}
        clearCompleted={clearCompleted}
        filter={filter}
        leftCount={todos.filter((t) => !t.completed).length}
      />
    </div>
  );
}
