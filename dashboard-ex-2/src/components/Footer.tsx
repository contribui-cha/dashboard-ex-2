import { useTasks } from '../contexts/TasksContext';
import useWindowSize from '../hooks/useWindowSize';

function Footer() {
  const { tasks } = useTasks();
  const { width, height } = useWindowSize();

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(task => task.done).length;

  return (
    <footer className="bg-light border-top mt-4 py-3">
      <div className="container text-center">
        <p className="mb-1">
          <strong>Total de tarefas:</strong> {totalTasks} | <strong>Concluídas:</strong> {doneTasks}
        </p>
        <p className="text-muted small mb-0">
          Tamanho da janela: {width}x{height}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
