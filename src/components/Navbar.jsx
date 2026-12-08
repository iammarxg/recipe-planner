import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t, language, toggleLanguage } = useLanguage();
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
      <nav className="container nav-inner" aria-label={t('nav.label')}>
        <Link to="/" className="logo" onClick={closeMenu}>
          🍲 {t('brand')}
        </Link>

        <div className="nav-actions">
          <button
            className="lang-button"
            onClick={toggleLanguage}
            aria-label={t('nav.switchLanguageLabel')}
            lang={language === 'en' ? 'ar' : 'en'}
          >
            🌐 {t('nav.switchLanguage')}
          </button>
          <button
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? t('nav.close') : t('nav.menu')}
          </button>
        </div>

        <ul id="nav-links" className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <li><NavLink to="/" end onClick={closeMenu}>{t('nav.home')}</NavLink></li>
          <li><NavLink to="/search" onClick={closeMenu}>{t('nav.search')}</NavLink></li>
          {user ? (
            <>
              <li><NavLink to="/favorites" onClick={closeMenu}>{t('nav.favorites')}</NavLink></li>
              <li><NavLink to="/planner" onClick={closeMenu}>{t('nav.planner')}</NavLink></li>
              <li><NavLink to="/shopping-list" onClick={closeMenu}>{t('nav.shoppingList')}</NavLink></li>
              <li>
                <button className="btn btn-small btn-outline" onClick={handleLogout}>
                  {t('nav.logout')}
                </button>
              </li>
            </>
          ) : (
            <>
              <li><NavLink to="/login" onClick={closeMenu}>{t('nav.login')}</NavLink></li>
              <li>
                <Link to="/signup" className="btn btn-small" onClick={closeMenu}>
                  {t('nav.signup')}
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}
