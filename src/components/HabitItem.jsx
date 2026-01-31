function HabitItem({ habit, onToggle, onDelete, theme }) {
  const baseBg =
    theme === "dark"
      ? habit.completed
        ? "bg-emerald-700"
        : "bg-slate-800"
      : habit.completed
      ? "bg-emerald-200"
      : "bg-white border";

  const textColor =
    theme === "dark"
      ? habit.completed
        ? "text-slate-300 line-through"
        : "text-white"
      : habit.completed
      ? "text-emerald-800 line-through"
      : "text-black";

  return (
    <div
      className={`flex items-center justify-between p-3 rounded ${baseBg}`}
    >
      <span
        onClick={() => onToggle(habit.id)}
        className={`cursor-pointer flex-1 ${textColor}`}
      >
        {habit.title}
      </span>

      <button
        onClick={() => onDelete(habit.id)}
        className="ml-3 text-red-500 hover:text-red-600"
      >
        ✕
      </button>
    </div>
  );
}

export default HabitItem;
