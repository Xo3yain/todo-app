import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onDelete, onClearCompleted, onEdit }) {
  if (todos.length === 0) {
    return <p className="empty-list">Задач пока нет</p>;
  }

  return (
    <>
      <ul className="todo-list">
        {todos.map(todo => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onToggle={onToggle} 
            onDelete={onDelete} 
            onEdit={onEdit}
          />
        ))}
      </ul>
      <button onClick={onClearCompleted} className="clear-btn">
        Очистить выполненные
      </button>
    </>
  );
}

export default TodoList;