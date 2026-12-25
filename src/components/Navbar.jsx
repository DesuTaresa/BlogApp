import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const getNavLinkClass = ({ isActive }) =>
    isActive ? 'navbar__link navbar__link--active' : 'navbar__link';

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
          className={`navbar__toggle ${
            isMenuOpen ? 'navbar__toggle--open' : ''
          }`}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>

        <nav
          id="primary-navigation"
          className={`navbar__nav ${isMenuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="navbar__list">
            <li>
              <NavLink to="/" end className={getNavLinkClass} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/create"
                className={getNavLinkClass}
                onClick={closeMenu}
              >
                Write Post
              </NavLink>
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
