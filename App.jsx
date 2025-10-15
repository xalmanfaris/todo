import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => task.trim() && (setTodos([...todos, task]), setTask(""));
  const deleteTodo = (i) => setTodos(todos.filter((_, index) => index !== i));

  return (
    <div>
      
      <nav className="navbar navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Todo App</span>
        </div>
      </nav>

      
      <div className="container mt-4" style={{ maxWidth: "500px" }}>
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="btn btn-success" onClick={addTodo}>
            Add Task
          </button>
        </div>

        <ul className="list-group">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {todo}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteTodo(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
