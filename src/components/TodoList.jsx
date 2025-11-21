import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

export default function TodoList({ filter }) {
  const todos = useSelector((state) => state);

  const filteredTodos =
    filter === "completed"
      ? todos.filter((t) => t.completed)
      : filter === "not-completed"
      ? todos.filter((t) => !t.completed)
      : todos;

  return (
    <div className="card shadow-sm p-3">
      <ul className="list-group">
        {filteredTodos.length === 0 ? (
          <p className="text-center m-0 text-muted">No tasks found</p>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))
        )}
      </ul>
    </div>
  );
}
