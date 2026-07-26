import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import FilterBar from './components/FilterBar'
import { CATEGORIES } from './constants'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    if (!saved) return []
    const parsed = JSON.parse(saved)
    return parsed.map((todo) => ({
      dueDate: null,
      category: CATEGORIES[CATEGORIES.length - 1],
      ...todo,
    }))
  })
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text, dueDate, category) => {
    const newTodo = { id: Date.now(), text, completed: false, dueDate, category }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const filteredTodos = todos.filter((todo) => {
    const categoryMatch = categoryFilter === 'all' || todo.category === categoryFilter
    const statusMatch =
      statusFilter === 'all' ||
      (statusFilter === 'completed' && todo.completed) ||
      (statusFilter === 'active' && !todo.completed)
    return categoryMatch && statusMatch
  })

  return (
    <div className="app">
      <h1>할 일 목록</h1>
      <TodoInput onAdd={addTodo} />
      <FilterBar
        categoryFilter={categoryFilter}
        onCategoryFilterChange={setCategoryFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}

export default App
