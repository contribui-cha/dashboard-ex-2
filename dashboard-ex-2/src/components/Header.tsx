import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { useTheme } from '../contexts/ThemeContext';

function Header() {
  const { user, logout } = useUser();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
      <div className="container-fluid">
        <div>
          <span className="navbar-brand mb-0 h1">Dashboard de Produtividade</span>
          {user && <small className="text-muted d-block">Olá, {user.name}!</small>}
        </div>
        <div className="d-flex gap-2 align-items-center">
          {user && (
            <>
              <Link to="/dashboard" className="btn btn-link">Dashboard</Link>
              <Link to="/about" className="btn btn-link">Sobre</Link>
              <button onClick={toggleTheme} className="btn btn-outline-secondary">
                {theme === 'light' ? '🌙' : '☀️'}
              </button>
              <button onClick={handleLogout} className="btn btn-outline-danger">Sair</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
