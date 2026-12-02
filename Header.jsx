
import { useAuth } from '../context/AuthContext.jsx';

const Header = ({ setPage }) => {
  const { user, toggleTutor, setLoginOpen } = useAuth();
  return (
    <header className="header">
      <button className="logo" onClick={() => setPage('home')}>BSS</button>
      <nav>
        {user ? (
          <button className="nav-link" onClick={() => setPage('profile')}>Perfil</button>
        ) : (
          <button className="nav-link" onClick={() => setLoginOpen(true)}>Login</button>
        )}
        <button className="btn" onClick={toggleTutor}>{user?.es_tutor ? 'Modo estudiante' : 'Ser tutor'}</button>
      </nav>
    </header>
  );
};

export default Header;
