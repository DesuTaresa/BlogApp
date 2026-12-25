import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__brand-header">
              <span className="footer__monogram" aria-hidden="true">
                V
              </span>
              <p className="footer__title">Verdant Journal</p>
            </div>
            <p className="footer__description">
              Thoughtful essays, engineering notes, and independent stories
              presented in a calm, distraction-free reading environment.
            </p>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">Navigation</h2>
            <nav className="footer__nav" aria-label="Footer navigation">
              <Link to="/" className="footer__link">
                Home Feed
              </Link>
              <Link to="/create" className="footer__link">
                Write Post
              </Link>
              <Link to="/about" className="footer__link">
                About
              </Link>
            </nav>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">Edition</h2>
            <p className="footer__meta">
              Powered by React, Vite, React Router, and the JSONPlaceholder API.
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} Verdant Journal. All rights reserved.
          </p>
          <p className="footer__note">Editorial Reading Experience</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
