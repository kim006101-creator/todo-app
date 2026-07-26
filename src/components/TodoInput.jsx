import { useState } from 'react'
import { CATEGORIES } from '../constants'

function TodoInput({ onAdd }) {
  const [text, setText] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])

  const handleAdd = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed, dueDate || null, category)
    setText('')
    setDueDate('')
  }

  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="할 일을 입력하세요"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <button type="button" onClick={handleAdd}>추가</button>
    </div>
  )
}

export default TodoInput
