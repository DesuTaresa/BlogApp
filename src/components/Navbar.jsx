import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const { pathname } = useLocation();
  const [menuState, setMenuState] = useState({
    isOpen: false,
    pathname,
  });

  const isMenuOpen = menuState.isOpen && menuState.pathname === pathname;

  const closeMenu = () => setMenuState({ isOpen: false, pathname });
  const toggleMenu = () =>
    setMenuState({ isOpen: !isMenuOpen, pathname });

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuState({ isOpen: false, pathname });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen, pathname]);

  const getNavLinkClass = ({ isActive }) =>
    isActive ? 'navbar__link navbar__link--active' : 'navbar__link';

  const isWriteActive = pathname === '/new' || pathname === '/create';

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__logo" aria-hidden="true">
            V
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__title">Verdant Journal</span>
            <span className="navbar__tagline">Independent Editorial</span>
          </span>
        </Link>

        <button
          type="button"
          className={
            isMenuOpen
              ? 'navbar__toggle navbar__toggle--open'
              : 'navbar__toggle'
          }
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={toggleMenu}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>

        <nav
          id="primary-navigation"
          className={
            isMenuOpen ? 'navbar__nav navbar__nav--open' : 'navbar__nav'
          }
          aria-label="Primary navigation"
        >
          <ul className="navbar__list">
            <li>
              <NavLink to="/" end className={getNavLinkClass} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <Link
                to="/new"
                className={
                  isWriteActive
                    ? 'navbar__link navbar__link--active'
                    : 'navbar__link'
                }
                aria-current={isWriteActive ? 'page' : undefined}
                onClick={closeMenu}
              >
                Write Post
              </Link>
            </li>
            <li>
              <NavLink to="/about" className={getNavLinkClass} onClick={closeMenu}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
