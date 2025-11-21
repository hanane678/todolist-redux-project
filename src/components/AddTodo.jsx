import { useState } from "react";
import { useDispatch } from "react-redux";

export default function AddTodo() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const addTodo = () => {
    if (title.trim() === "") return;

    dispatch({
      type: "ADD_TODO",
      payload: {
        id: Date.now(),
        title,
        completed: false,
      },
    });

    setTitle("");
  };

  return (
    <div className="card p-3 shadow-sm mb-4">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button className="btn btn-primary" onClick={addTodo}>
          Add
        </button>
      </div>
    </div>
  );
}
