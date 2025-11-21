import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import FilterButtons from "./components/FilterButtons";

export default function App() {
  const [filter, setFilter] = useState("all");

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h1 className="text-center mb-4">📝 TodoList Redux</h1>

      <AddTodo />
      <FilterButtons setFilter={setFilter} />
      <TodoList filter={filter} />
    </div>
  );
}
