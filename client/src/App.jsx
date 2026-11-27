import { useEffect, useState } from 'react'
import './App.css'

const API_URL = '/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then(setTasks)
      .catch(() => setError('Could not load tasks. Is the server running?'))
  }, [])

  async function addTask(e) {
    e.preventDefault()
    if (!title.trim()) return

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    const newTask = await res.json()
    setTasks([newTask, ...tasks])
    setTitle('')
  }

  async function toggleTask(id) {
    const res = await fetch(`${API_URL}/${id}`, { method: 'PATCH' })
    const updated = await res.json()
    setTasks(tasks.map((t) => (t._id === id ? updated : t)))
  }

  async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    setTasks(tasks.filter((t) => t._id !== id))
  }

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}
      {tasks.length === 0 && !error && <p>No tasks yet. Add one above!</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task._id} className={task.completed ? 'done' : ''}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task._id)}
            />
            <span>{task.title}</span>
            <button className="delete" onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
