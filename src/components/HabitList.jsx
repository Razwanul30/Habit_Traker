import HabitItem from "./HabitItem";

function HabitList({ habits, onToggle, onDelete, theme }) {
  if (habits.length === 0) {
    return (
      <p
        className={`text-center
          ${theme === "dark" ? "text-slate-400" : "text-gray-500"}
        `}
      >
        No habits yet 🚀
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggle={onToggle}
          onDelete={onDelete}
          theme={theme}
        />
      ))}
    </div>
  );
}

export default HabitList;
