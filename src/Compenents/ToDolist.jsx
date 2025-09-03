import React from "react";

export default function TodoList({
  todos,
  toggleTodo,
  setFilter,
  clearCompleted,
  filter,
  leftCount,
}) {
  return (
    <div className="w-full max-w-md mt-6">
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          {/* List of todos */}
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li key={todo.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span
                  className={todo.completed ? "line-through text-gray-400" : ""}
                >
                  {todo.text}
                </span>
              </li>
            ))}
          </ul>

          {/* Items left */}
          <p className="text-sm mt-2">{leftCount} items left</p>

          {/* Filters */}
          <div className="flex justify-center gap-4 mt-2">
            <button
              className={`link ${filter === "all" ? "link-primary" : ""}`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={`link ${filter === "active" ? "link-primary" : ""}`}
              onClick={() => setFilter("active")}
            >
              Active
            </button>
            <button
              className={`link ${filter === "completed" ? "link-primary" : ""}`}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>

          {/* Clear completed */}
          <div className="mt-4 text-center">
            <button className="link link-hover" onClick={clearCompleted}>
              Clear Completed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
