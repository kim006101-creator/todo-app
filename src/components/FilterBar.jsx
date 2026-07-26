import { CATEGORIES } from '../constants'

function FilterBar({ categoryFilter, onCategoryFilterChange, statusFilter, onStatusFilterChange }) {
  return (
    <div className="filter-bar">
      <select value={categoryFilter} onChange={(e) => onCategoryFilterChange(e.target.value)}>
        <option value="all">전체 카테고리</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select value={statusFilter} onChange={(e) => onStatusFilterChange(e.target.value)}>
        <option value="all">전체 상태</option>
        <option value="active">미완료</option>
        <option value="completed">완료</option>
      </select>
    </div>
  )
}

export default FilterBar
