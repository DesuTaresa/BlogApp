import { Link, useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

function NotFoundPage() {
  useDocumentTitle('Page Not Found — Verdant Journal');
  const { pathname } = useLocation();

  return (
    <section className="not-found" aria-labelledby="not-found-heading">
      <div className="not-found__icon" aria-hidden="true">
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      </div>
      <span className="not-found__code">404</span>
      <h1 id="not-found-heading" className="page-title">
        Page not found
      </h1>
      <p className="page-lead">
        We couldn&apos;t find a page matching <code>{pathname}</code>. It may
        have been moved or the URL may be misspelled.
      </p>
      <div className="not-found__actions">
        <Link to="/" className="btn btn--primary">
          Return to Home
        </Link>
        <Link to="/about" className="btn btn--secondary">
          Visit About
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
