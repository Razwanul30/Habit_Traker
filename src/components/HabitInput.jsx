import { useState } from "react";

function HabitInput({ onAdd }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="New habit..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="
          flex-1 px-3 py-2 rounded focus:outline-none
          bg-white text-black placeholder-gray-500
          dark:bg-slate-800 dark:text-white dark:placeholder-slate-400
          border dark:border-none
        "
      />
      <button
        className="
          px-4 rounded font-semibold
          bg-emerald-500 text-black
          hover:bg-emerald-600 transition
        "
      >
        Add
      </button>
    </form>
  );
}

export default HabitInput;
