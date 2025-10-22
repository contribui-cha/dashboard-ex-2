import Header from '../components/Header';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import Footer from '../components/Footer';

function Dashboard() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="container my-4" style={{ maxWidth: '800px' }}>
        <h2 className="mb-4">Minhas Tarefas</h2>
        <TaskForm />
        <TaskList />
      </main>
      <Footer />
    </div>
  );
}

export default Dashboard;
