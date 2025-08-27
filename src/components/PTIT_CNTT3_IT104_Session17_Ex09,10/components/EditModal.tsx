import React, { useState, useEffect } from "react";

interface Props {
  initialValue: string;
  onCancel: () => void;
  onSave: (nextName: string) => void;
  validate: (v: string, current: string) => string;
}

const EditModal: React.FC<Props> = ({ initialValue, onCancel, onSave, validate }) => {
  const [value, setValue] = useState(initialValue);
  const [err, setErr] = useState("");

  useEffect(() => { setValue(initialValue); setErr(""); }, [initialValue]);

  const submit = () => {
    const msg = validate(value, initialValue);
    if (msg) { setErr(msg); return; }
    onSave(value.trim());
  };

  return (
    <div className="modal-overlay">
      <div className="todo-modal card">
        <div className="modal-head">
          <h3>Cập nhật công việc</h3>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>
        <div className="modal-body edit">
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 14, fontWeight: 500, display: "block", marginBottom: 6 }}>
              Tên công việc
            </label>
            <input
              autoFocus
              className="todo-input"
              style={{ width: "100%", background: "#fff" }}
              value={value}
              onChange={e => { setValue(e.target.value); if (err) setErr(""); }}
              onKeyDown={e => { if (e.key === "Enter") submit(); }}
              placeholder="Nhập tên công việc"
            />
            {err && <p className="field-error" style={{ margin: "6px 0 0" }}>{err}</p>}
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onCancel}>Hủy</button>
            <button className="btn btn-primary" onClick={submit}>Lưu</button>
        </div>
      </div>
    </div>
  );
};
export default EditModal;