import './App.css'
import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    axios.get("/api/todos")
      .then((res) => setTodos(res.data))
      .catch((err) => console.log(err));
  }, []);

  const addTodo = () => {
    axios.post("/api/todos", { title, description, completed: false })
      .then((res) => setTodos((prevTodos) => [...prevTodos, res.data]))
      .catch((err) => console.log(err));
    setTitle("");
    setDescription("");
  };

  //comment for toggleTodo
  const toggleTodo = (id) => {
    axios.put(`/api/todos/${id}`, {
      completed: !todos.find(todo => todo.id === id).completed
    })
      .then((res) => setTodos((prevTodos) => prevTodos.map(todo => todo.id === id ? res.data : todo)))
      .catch((err) => console.log(err));
  };

  const deleteTodo = (id) => {
    axios.delete(`/api/todos/${id}`)
      .then((res) => setTodos((prevTodos) => prevTodos.filter(todo => todo.id !== id)))
      .catch((err) => console.log(err));
  };

  return (
    <div className="app-container">
      <main className="todo-container">
        <header className="todo-header">
          <h1>My Tasks</h1>
          <p className="subtitle">Keep track of your daily goals</p>
        </header>

        <div className="add-todo-form">
          <div className="input-group">
            <input type="text" className="form-input" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input type="text" className="form-input" placeholder="Task Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <button className="form-button" onClick={addTodo}>
            Add Task
          </button>
        </div>


        {todos.length === 0 ? (
          <div className="empty-state">No tasks available yet!</div>
        ) : (
          <ul className="todo-list">
            {todos.map(todo => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <div className="todo-content">
                  <span className="todo-title">{todo.title}</span>
                  {todo.description && <span className="todo-description">{todo.description}</span>}
                </div>
                <div className="todo-actions">
                  <div className="todo-status">
                    {todo.completed ? (
                      <span className="status-badge done">Done</span>
                    ) : (
                      <span className="status-badge pending">Pending</span>
                    )}
                  </div>
                  <input type="checkbox" className="todo-checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)} aria-label="Toggle completion" />

                  <button className="icon-button delete-btn" onClick={() => deleteTodo(todo.id)} aria-label="Delete todo" title="Delete">
                    <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}

export default App
