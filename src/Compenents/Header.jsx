import React from "react";

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="h-full flex justify-center items-center gap-4 p-4 bg-center">
      <h1 className="text-3xl font-bold">To-Do</h1>
      <button onClick={toggleTheme}>
        <img
          src={
            theme ? "public/images/icon-sun.svg" : "public/images/icon-moon.svg"
          }
          alt="theme icon"
        />
        {theme ? "Light" : "Dark"}
      </button>
    </header>
  );
}
