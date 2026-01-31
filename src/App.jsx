import { useEffect, useState } from "react";
import HabitInput from "./components/HabitInput";
import HabitList from "./components/HabitList";
import "./App.css";

function App() {
  /* -------------------- HABITS STATE -------------------- */
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : [];
  });

  /* -------------------- THEME STATE -------------------- */
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  /* -------------------- SEARCH STATE -------------------- */
  const [search, setSearch] = useState("");

  /* -------------------- ADD HABIT -------------------- */
  const addHabit = (title) => {
    setHabits([
      ...habits,
      {
        id: Date.now(),
        title,
        completed: false,
      },
    ]);
  };

  /* -------------------- TOGGLE HABIT -------------------- */
  const toggleHabit = (id) => {
    setHabits(
      habits.map((h) =>
        h.id === id ? { ...h, completed: !h.completed } : h
      )
    );
  };

  /* -------------------- DELETE HABIT -------------------- */
  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  /* -------------------- SAVE TO LOCAL STORAGE -------------------- */
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  /* -------------------- THEME PERSIST -------------------- */
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  /* -------------------- DAILY RESET LOGIC -------------------- */
  useEffect(() => {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem("lastDate");

    if (lastDate !== today) {
      setHabits((prev) =>
        prev.map((h) => ({ ...h, completed: false }))
      );
      localStorage.setItem("lastDate", today);
    }
  }, []);

  /* -------------------- PROGRESS -------------------- */
  const completedCount = habits.filter((h) => h.completed).length;
  const progress =
    habits.length === 0
      ? 0
      : Math.round((completedCount / habits.length) * 100);

  /* -------------------- SEARCH FILTER -------------------- */
  const filteredHabits = habits.filter((h) =>
    h.title.toLowerCase().includes(search.toLowerCase())
  );

  /* -------------------- THEME STYLES -------------------- */
  const bgClass =
    theme === "dark"
      ? "bg-slate-900 text-white"
      : "bg-gray-100 text-slate-900";

  return (
    <div className={`min-h-screen ${bgClass} flex justify-center p-6`}>
      <div className="w-full max-w-md">
        {/* ---------- HEADER ---------- */}
        {/* ---------- HEADER ---------- */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Habit Tracker 🔥</h1>

          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={`px-3 py-1 rounded text-sm font-medium transition
      ${
        theme === "dark" ? "bg-slate-700 text-white" : "bg-slate-300 text-black"
      }`}
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>

        {/* ---------- THEME TOGGLE ---------- */}
        {/* <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="mb-4 text-sm px-3 py-1 rounded bg-slate-700 text-white"
        >
          Switch to {theme === "dark" ? "Light" : "Dark"} Mode
        </button> */}

        {/* ---------- PROGRESS ---------- */}
        {/* ---------- PROGRESS ---------- */}
        <p
          className={`text-center mb-2
    ${theme === "dark" ? "text-slate-400" : "text-gray-600"}
  `}
        >
          Progress: {completedCount}/{habits.length} ({progress}%)
        </p>

        <div
          className={`w-full rounded h-2 mb-4
    ${theme === "dark" ? "bg-slate-700" : "bg-gray-300"}
  `}
        >
          <div
            className="bg-emerald-500 h-2 rounded transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* ---------- SEARCH ---------- */}
        <input
          type="text"
          placeholder="Search habit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`w-full mb-3 px-3 py-2 rounded focus:outline-none
          ${
            theme === "dark"
              ? "bg-slate-800 text-white placeholder-slate-400"
              : "bg-white text-black placeholder-gray-500 border"
          }`}
        />

        {/* ---------- ADD HABIT ---------- */}
        <HabitInput onAdd={addHabit} />

        {/* ---------- HABIT LIST ---------- */}
        <HabitList
          habits={filteredHabits}
          onToggle={toggleHabit}
          onDelete={deleteHabit}
          theme={theme}
        />
      </div>
    </div>
  );
}

export default App;
