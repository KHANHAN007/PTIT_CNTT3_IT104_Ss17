import React, { useEffect, useState } from "react";
import "./components/todo.css";
import TodoList from "./components/TodoList";
import ConfirmModal from "./components/ConfirmModal";
import EditModal from "./components/EditModal";

export interface Task {
  id: string;
  name: string;
  done: boolean;
}
const LS_KEY = "todos_v1";

function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [pendingEditId, setPendingEditId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed: Task[] = JSON.parse(raw);
        setTasks(Array.isArray(parsed) ? parsed : []);
      }
    } catch {}
  }, []);

  const persist = (next: Task[]) => {
    setTasks(next);
    localStorage.setItem(LS_KEY, JSON.stringify(next));
  };

  const validateNew = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) return "Tên công việc không được để trống";
    if (tasks.some(t => t.name.toLowerCase() === trimmed.toLowerCase()))
      return "Tên công việc đã tồn tại";
    return "";
  };

  const validateEdit = (value: string, current: string): string => {
    const trimmed = value.trim();
    if (!trimmed) return "Tên công việc không được để trống";
    if (
      trimmed.toLowerCase() !== current.toLowerCase() &&
      tasks.some(t => t.name.toLowerCase() === trimmed.toLowerCase())
    )
      return "Tên công việc đã tồn tại";
    return "";
  };

  const handleAdd = () => {
    const msg = validateNew(name);
    if (msg) {
      setError(msg);
      return;
    }
    const newTask: Task = {
      id: Date.now().toString(36),
      name: name.trim(),
      done: false
    };
    persist([...tasks, newTask]);
    setName("");
    setError("");
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  const askDelete = (id: string) => setPendingDeleteId(id);
  const confirmDelete = () => {
    if (!pendingDeleteId) return;
    persist(tasks.filter(t => t.id !== pendingDeleteId));
    setPendingDeleteId(null);
  };
  const cancelDelete = () => setPendingDeleteId(null);

  const askEdit = (id: string) => setPendingEditId(id);
  const confirmEdit = (nextName: string) => {
    if (!pendingEditId) return;
    const next = tasks.map(t =>
      t.id === pendingEditId ? { ...t, name: nextName } : t
    );
    persist(next);
    setPendingEditId(null);
  };
  const cancelEdit = () => setPendingEditId(null);

  const toggleDone = (id: string) => {
    const next = tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    persist(next);
  };

  const doneCount = tasks.filter(t => t.done).length;
  const allDone = tasks.length > 0 && doneCount === tasks.length;

  const pendingTask = tasks.find(t => t.id === pendingDeleteId);
  const editTask = tasks.find(t => t.id === pendingEditId);

  return (
    <div className="page-wrap">
      <div className="todo-app card">
        <h2 className="todo-title">Danh sách công việc</h2>
        <div className="todo-input-row">
          <input
            className="todo-input"
            placeholder="Nhập tên công việc"
            value={name}
            onChange={e => {
              setName(e.target.value);
              if (error) setError("");
            }}
            onKeyDown={handleKey}
          />
          <button className="btn btn-primary" onClick={handleAdd}>
            Thêm
          </button>
        </div>
        {error && <p className="field-error">{error}</p>}

        <TodoList
          tasks={tasks}
          onAskDelete={askDelete}
          onAskEdit={askEdit}
          onToggle={toggleDone}
        />

        <div className="summary-bar">
          {allDone
            ? "Hoàn thành công việc."
            : <>Công việc đã hoàn thành: <b>{doneCount} / {tasks.length}</b></>}
        </div>
      </div>

      {pendingDeleteId && pendingTask && (
        <ConfirmModal
          taskName={pendingTask.name}
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
        />
      )}

      {pendingEditId && editTask && (
        <EditModal
          initialValue={editTask.name}
          validate={validateEdit}
          onCancel={cancelEdit}
          onSave={confirmEdit}
        />
      )}
    </div>
  );
}
export default TodoApp;