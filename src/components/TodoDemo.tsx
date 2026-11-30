import { useState, type FormEvent } from "react";

type Todo = { id: number; label: string; done: boolean };

const initial: Todo[] = [
  { id: 1, label: "Ship DigitalMenu reorder endpoint", done: true },
  { id: 2, label: "Model BookIt reservation lifecycle", done: false },
  { id: 3, label: "Document API edge cases", done: false },
];

export default function TodoDemo() {
  const [todos, setTodos] = useState(initial);
  const [draft, setDraft] = useState("");
  const done = todos.filter((t) => t.done).length;

  const add = (e: FormEvent) => {
    e.preventDefault();
    const label = draft.trim();
    if (!label) return;
    setTodos((list) => [...list, { id: Date.now(), label, done: false }]);
    setDraft("");
  };

  return (
    <div className="todo">
      <div className="todo-head">
        <span>today / focus</span>
        <span>
          {done}/{todos.length} done
        </span>
      </div>
      <div className="todo-list">
        {todos.map((t) => (
          <div className="todo-item" key={t.id}>
            <button
              type="button"
              className={`check${t.done ? " done" : ""}`}
              aria-label={`${t.done ? "Reopen" : "Complete"} ${t.label}`}
              onClick={() => setTodos((list) => list.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))}
            >
              {t.done ? "✓" : ""}
            </button>
            <span className={`label${t.done ? " done" : ""}`}>{t.label}</span>
            <button
              type="button"
              className="delete"
              aria-label={`Remove ${t.label}`}
              onClick={() => setTodos((list) => list.filter((x) => x.id !== t.id))}
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <form className="todo-form" onSubmit={add}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a next step…"
          aria-label="New to-do"
          autoComplete="off"
        />
        <button aria-label="Add to-do">+</button>
      </form>
    </div>
  );
}
