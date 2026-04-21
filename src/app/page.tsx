"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

const STORAGE_KEY = "gstack-lab:todos";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setTodos(JSON.parse(raw));
      } catch {
        setTodos([]);
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, hydrated]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false },
    ]);
    setInput("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-16 px-4">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
          gstack lab — Todos
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8">
          gstack 스킬 실습용 샘플 앱
        </p>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="할 일 입력 후 Enter"
            className="flex-1 px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
            aria-label="새 할 일"
          />
          <button
            onClick={addTodo}
            className="px-4 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 font-medium hover:opacity-90 transition-opacity"
          >
            추가
          </button>
        </div>

        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                className="w-5 h-5 accent-zinc-900 dark:accent-zinc-100 cursor-pointer"
                aria-label={`${todo.text} 완료 표시`}
              />
              <span
                className={`flex-1 text-zinc-900 dark:text-zinc-50 ${
                  todo.done ? "line-through text-zinc-400 dark:text-zinc-600" : ""
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-sm text-zinc-400 hover:text-red-500 transition-colors"
                aria-label={`${todo.text} 삭제`}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && hydrated && (
          <p className="text-center text-sm text-zinc-400 py-8">
            아직 할 일이 없습니다
          </p>
        )}

        {todos.length > 0 && (
          <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400 text-center">
            남은 할 일 {remaining}개 / 전체 {todos.length}개
          </p>
        )}
      </div>
    </main>
  );
}
