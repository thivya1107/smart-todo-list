import { useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todoList, setTodoList] = useState([]);

  const addTodo = () => {
    if (todo.trim() === "") return;
    setTodoList([...todoList, todo]);
    setTodo("");
  };

  // ✅ DELETE FUNCTIONr
  const deleteTodo = (index) => {
    const newList = todoList.filter((_, i) => i !== index);
    setTodoList(newList);
  };

  return (
    <div className="app">
      <h1>📝 Smart To-Do List</h1>

      <input
        type="text"
        value={todo}
        placeholder="Enter a task"
        onChange={(e) => setTodo(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todoList.map((item, index) => (
          <li key={index}>
            {item}

            {/* ✅ DELETE BUTTON */}
            <button onClick={() => deleteTodo(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;