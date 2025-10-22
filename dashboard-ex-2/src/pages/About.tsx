import Header from '../components/Header';
import { useUser } from '../contexts/UserContext';

function About() {
  const { user } = useUser();

  return (
    <div className="d-flex flex-column min-vh-100">
      {user && <Header />}
      <main className="container my-5" style={{ maxWidth: '800px' }}>
        <div className="card shadow">
          <div className="card-body p-4">
            <h2 className="card-title mb-4">Sobre o App</h2>
            <p className="lead">
              Este é um dashboard de produtividade simples desenvolvido com React, TypeScript e React Router.
            </p>
            <h5 className="mt-4">Funcionalidades:</h5>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">✓ Gerenciamento de tarefas</li>
              <li className="list-group-item">✓ Tema claro/escuro</li>
              <li className="list-group-item">✓ Autenticação simples</li>
              <li className="list-group-item">✓ Persistência de dados no localStorage</li>
            </ul>
            <p className="text-muted fst-italic mt-4 mb-0">
              Desenvolvido por: Pablo F. Duarte Machado
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default About;
