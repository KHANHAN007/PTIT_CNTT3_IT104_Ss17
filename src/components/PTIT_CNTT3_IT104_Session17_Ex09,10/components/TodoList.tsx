import TodoListItem from "./TodoListItem";
import type { Task } from "../TodoApp";

interface Props {
  tasks: Task[];
  onAskDelete: (id: string) => void;
  onAskEdit: (id: string) => void;
  onToggle: (id: string) => void;
}

function TodoList({ tasks, onAskDelete, onAskEdit, onToggle }: Props) {
  if (!tasks.length) {
    return <ul className="todo-list" style={{ padding: "8px 0 24px", color: "#6b7280" }}>Chưa có công việc</ul>;
  }
  return (
    <ul className="todo-list">
      {tasks.map(t => (
        <TodoListItem
          key={t.id}
          label={t.name}
          done={t.done}
          onDelete={() => onAskDelete(t.id)}
          onEdit={() => onAskEdit(t.id)}
          onToggle={() => onToggle(t.id)}
        />
      ))}
    </ul>
  );
}
export default TodoList;