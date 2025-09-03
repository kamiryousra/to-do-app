import React, { useState } from "react";

export default function InputBox({ addTodo }) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    addTodo(value);
    setValue(""); // clear input
  };

  return (
    <div className="w-full max-w-md">
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body flex-row items-center">
          <input
            type="text"
            placeholder="Create a new todo..."
            className="input input-bordered flex-grow"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button className="btn btn-circle btn-primary" onClick={handleAdd}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}
