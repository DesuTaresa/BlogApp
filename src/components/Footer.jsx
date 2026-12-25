import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__title">Verdant Journal</p>
          <p className="footer__description">
            Thoughtful essays, engineering notes, and independent stories crafted
            for curious readers.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <Link to="/" className="footer__link">
            Home
          </Link>
          <Link to="/create" className="footer__link">
            Write Post
          </Link>
          <Link to="/about" className="footer__link">
            About
          </Link>
        </nav>

        <p className="footer__copyright">
          &copy; {currentYear} Verdant Journal. Built with React &amp; Vite.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
