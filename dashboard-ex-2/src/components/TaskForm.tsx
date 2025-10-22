import { useState } from 'react';
import { useTasks } from '../contexts/TasksContext';

function TaskForm() {
  const [taskText, setTaskText] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim()) {
      addTask(taskText);
      setTaskText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Nova tarefa..."
        />
        <button type="submit" className="btn btn-primary">
          Adicionar
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
