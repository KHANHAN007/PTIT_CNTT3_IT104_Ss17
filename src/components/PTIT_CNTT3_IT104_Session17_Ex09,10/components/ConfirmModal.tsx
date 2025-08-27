interface Props {
  taskName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

function ConfirmModal({ taskName, onCancel, onConfirm }: Props) {
  return (
    <div className="modal-overlay">
      <div className="todo-modal card">
        <div className="modal-head">
          <h3>Xác nhận</h3>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>
        <div className="modal-body">
          <div className="alert-icon">!</div>
          <p>Bạn có xác nhận xóa công việc <b>&lt;{taskName}&gt;</b> không?</p>
        </div>
        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onCancel}>Hủy</button>
          <button className="btn btn-primary" onClick={onConfirm}>Đồng ý</button>
        </div>
      </div>
    </div>
  );
}
export default ConfirmModal;