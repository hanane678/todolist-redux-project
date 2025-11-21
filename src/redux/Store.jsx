import { createStore } from "redux";
import todosReducer from "./TodosReducer";

const store = createStore(todosReducer);

export default store;
