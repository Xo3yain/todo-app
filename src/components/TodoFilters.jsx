function TodoFilters({ filter, setFilter }) {
  return (
    <div className="todo-filters">
      <button 
        onClick={() => setFilter('all')}
        className={filter === 'all' ? 'active' : ''}
      >
        Все
      </button>
      <button 
        onClick={() => setFilter('active')}
        className={filter === 'active' ? 'active' : ''}
      >
        Активные
      </button>
      <button 
        onClick={() => setFilter('completed')}
        className={filter === 'completed' ? 'active' : ''}
      >
        Выполненные
      </button>
    </div>
  );
}

export default TodoFilters;