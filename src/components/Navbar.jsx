import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleLogout() {
    try {
      await logout();
      closeMenu();
      navigate('/login');
    } catch {
      console.error('Failed to log out');
    }
  }

  return (
    <header className="navbar">
      <nav className="container nav-inner" aria-label="Main navigation">
        <Link to="/" className="logo" onClick={closeMenu}>
          🍲 Recipe Planner
        </Link>

        <button
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <ul id="nav-links" className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
          <li><NavLink to="/search" onClick={closeMenu}>Search</NavLink></li>
          {user ? (
            <>
              <li><NavLink to="/favorites" onClick={closeMenu}>Favorites</NavLink></li>
              <li><NavLink to="/planner" onClick={closeMenu}>Meal Planner</NavLink></li>
              <li>
                <button className="btn btn-small btn-outline" onClick={handleLogout}>
                  Log out
                </button>
              </li>
            </>
          ) : (
            <>
              <li><NavLink to="/login" onClick={closeMenu}>Log in</NavLink></li>
              <li>
                <Link to="/signup" className="btn btn-small" onClick={closeMenu}>
                  Sign up
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
