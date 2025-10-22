import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { TasksProvider } from './contexts/TasksContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <ThemeProvider>
          <TasksProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/" element={<Navigate to="/login" />} />
            </Routes>
          </TasksProvider>
        </ThemeProvider>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
