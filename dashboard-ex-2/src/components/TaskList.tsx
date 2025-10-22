import { useTasks } from '../contexts/TasksContext';

function TaskList() {
  const { tasks, toggleTask, removeTask } = useTasks();

  if (tasks.length === 0) {
    return <div className="alert alert-info">Nenhuma tarefa ainda. Adicione uma!</div>;
  }

  return (
    <ul className="list-group">
      {tasks.map((task) => (
        <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center">
          <div className="form-check">
            <input
              type="checkbox"
              className="form-check-input"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              id={`task-${task.id}`}
            />
            <label
              className="form-check-label"
              htmlFor={`task-${task.id}`}
              style={{ textDecoration: task.done ? 'line-through' : 'none' }}
            >
              {task.text}
            </label>
          </div>
          <button onClick={() => removeTask(task.id)} className="btn btn-danger btn-sm">
            Excluir
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
