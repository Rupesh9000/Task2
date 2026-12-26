import { useState } from "react";
import { taskSummary } from "./taskSummary";

export default function TaskBoard({ initialTasks }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [openOnly, setOpenOnly] = useState(false);

  const { open, done, total } = taskSummary(tasks);
  const visible = openOnly ? tasks.filter((t) => t.status === "OPEN") : tasks;

  function toggle(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "OPEN" ? "DONE" : "OPEN" } : t
      )
    );
  }

  return (
    <main>
      <h1>Task board</h1>
      <p>Open: {open} | Done: {done} | Total: {total}</p>

      <label>
        <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} />
        Show open only
      </label>

      {visible.length === 0 ? (
        <p>No tasks</p>
      ) : (
        <ul>
          {visible.map((t) => (
            <li key={t.id}>
              <label>
                <input type="checkbox" checked={t.status === "DONE"} onChange={() => toggle(t.id)} />
                {t.title}
              </label>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
