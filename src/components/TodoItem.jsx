function isOverdue(todo) {
  if (!todo.dueDate || todo.completed) return false
  const today = new Date().toISOString().slice(0, 10)
  return todo.dueDate < today
}

function TodoItem({ todo, onToggle, onDelete }) {
  const overdue = isOverdue(todo)

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}${overdue ? ' overdue' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      {todo.category && <span className="badge">{todo.category}</span>}
      {todo.dueDate && <span className="due-date">{todo.dueDate}</span>}
      <button type="button" onClick={() => onDelete(todo.id)}>삭제</button>
    </li>
  )
}

export default TodoItem
