import { Link, useLocation } from 'react-router-dom';

function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="not-found" aria-labelledby="not-found-heading">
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
