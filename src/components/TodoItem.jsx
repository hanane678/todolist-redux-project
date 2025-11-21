import { useDispatch } from "react-redux";
import { useState } from "react";

export default function TodoItem({ todo }) {
  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState(todo.title);

  const dispatch = useDispatch();

  const saveUpdate = () => {
    dispatch({
      type: "UPDATE_TODO",
      payload: { id: todo.id, title },
    });
    setEditMode(false);
  };

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center py-3">
      {/* LEFT SIDE */}
      <div className="d-flex align-items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() =>
            dispatch({ type: "TOGGLE_TODO", payload: todo.id })
          }
        />

        {editMode ? (
          <input
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        ) : (
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              fontSize: "1.1rem",
            }}
          >
            {todo.title}
          </span>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="d-flex gap-2">
        {editMode ? (
          <button className="btn btn-sm btn-success" onClick={saveUpdate}>
            Save
          </button>
        ) : (
          <button
            className="btn btn-sm btn-warning"
            onClick={() => setEditMode(true)}
          >
            Edit
          </button>
        )}

        <button
          className="btn btn-sm btn-danger"
          onClick={() =>
            dispatch({ type: "DELETE_TODO", payload: todo.id })
          }
        >
          Delete
        </button>
      </div>
    </li>
  );
}
