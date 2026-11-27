import { useState } from 'react';
import { useTodos } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed; 
    return true;
  });

  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="app-container">
      <h1>ToDo-лист</h1>
      
      <p style={{ textAlign: 'center', color: '#64748b', marginTop: '-10px', marginBottom: '20px' }}>
        Осталось выполнить: {activeCount}
      </p>

      <TodoForm onAdd={addTodo} />
      
      <TodoFilters filter={filter} setFilter={setFilter} />
      
      <TodoList 
        todos={filteredTodos} 
        onToggle={toggleTodo} 
        onDelete={deleteTodo} 
        onClearCompleted={clearCompleted}
        onEdit={editTodo}
      />
    </div>
  );
}

export default App;