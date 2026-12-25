import { Link } from 'react-router-dom';

function AboutPage() {
  return (
    <section className="page-section" aria-labelledby="about-heading">
      <header className="page-header">
        <span className="eyebrow">About</span>
        <h1 id="about-heading" className="page-title">
          About Verdant Journal
        </h1>
        <p className="page-lead">
          An editorial reading experience built to highlight clear writing,
          calm typography, and fast client-side navigation.
        </p>
      </header>

      <div className="content-grid">
        <article className="editorial-card">
          <h2 className="editorial-card__title">Editorial Philosophy</h2>
          <p className="editorial-card__body">
            Verdant Journal prioritizes distraction-free reading. Warm paper
            tones, deep forest accents, and generous spacing let every article
            stand on its own without visual clutter.
          </p>
        </article>

        <article className="editorial-card">
          <h2 className="editorial-card__title">Technical Foundation</h2>
          <p className="editorial-card__body">
            Built with React, Vite, React Router DOM, and modular CSS3. Data
            integration with the JSONPlaceholder API will power dynamic post
            browsing, detail views, and publishing workflows.
          </p>
        </article>
      </div>

      <div className="page-actions">
        <Link to="/" className="btn btn--primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default AboutPage;
