import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="page-section" aria-labelledby="home-heading">
      <div className="editorial-hero">
        <span className="eyebrow">Editorial Journal</span>
        <h1 id="home-heading" className="page-title">
          Ideas worth reading, written with clarity.
        </h1>
        <p className="page-lead">
          Welcome to Verdant Journal—an independent publication dedicated to
          software craftsmanship, thoughtful design, and long-form essays.
        </p>
        <div className="hero-actions">
          <Link to="/about" className="btn btn--secondary">
            About This Publication
          </Link>
        </div>
      </div>

      <div className="notice-panel">
        <h2 className="notice-panel__title">Posts Feed Ready for Phase 3</h2>
        <p className="notice-panel__text">
          Application layout, shared navigation, and routing are active. Live
          article fetching from JSONPlaceholder, post cards, and search will be
          integrated in the next phase.
        </p>
      </div>
    </section>
  );
}

export default HomePage;
