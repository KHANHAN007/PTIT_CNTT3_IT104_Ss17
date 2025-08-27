interface Props {
  label: string;
  done: boolean;
  onDelete: () => void;
  onEdit: () => void;
  onToggle: () => void;
}

function TodoListItem({ label, done, onDelete, onEdit, onToggle }: Props) {
  return (
    <li className={`todo-item ${done ? "is-done" : ""}`}>
      <label className="check-wrap">
        <input type="checkbox" checked={done} onChange={onToggle} />
        <span className="fake-box" />
      </label>
      <span className="todo-text">{label}</span>
      <button className="icon-btn edit" title="Sửa" onClick={onEdit}>✎</button>
      <button className="icon-btn delete" title="Xóa" onClick={onDelete}>🗑</button>
    </li>
  );
}
export default TodoListItem;