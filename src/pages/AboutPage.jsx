import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import './AboutPage.css';

function AboutPage() {
  useDocumentTitle('About — Verdant Journal');

  return (
    <section className="page-section" aria-labelledby="about-heading">
      <div className="editorial-hero">
        <span className="eyebrow">About the Publication</span>
        <h1 id="about-heading" className="page-title">
          Crafted for calm reading and clear ideas.
        </h1>
        <p className="page-lead">
          Verdant Journal is a modern editorial blogging platform designed with
          warm ivory surfaces, forest green accents, and distraction-free
          typography.
        </p>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <span className="about-card__index" aria-hidden="true">
            01
          </span>
          <h2 className="about-card__title">Editorial Philosophy</h2>
          <p className="about-card__body">
            Long-form writing deserves generous whitespace, measured line
            lengths, and restrained visual accents. Every view is structured to
            keep focus squarely on the story.
          </p>
        </article>

        <article className="about-card">
          <span className="about-card__index" aria-hidden="true">
            02
          </span>
          <h2 className="about-card__title">Interactive Features</h2>
          <p className="about-card__body">
            Browse live articles fetched from JSONPlaceholder, filter instantly
            with real-time search, read full formatted stories, and publish new
            entries with validated forms.
          </p>
        </article>

        <article className="about-card">
          <span className="about-card__index" aria-hidden="true">
            03
          </span>
          <h2 className="about-card__title">Technical Architecture</h2>
          <p className="about-card__body">
            Built with React, Vite, React Router DOM, Hooks, and modular CSS3.
            API services, validation rules, and UI components are cleanly
            separated for maintainability.
          </p>
        </article>
      </div>

      <div className="about-cta">
        <div>
          <h2 className="about-cta__title">Ready to explore or contribute?</h2>
          <p className="about-cta__text">
            Dive into the latest articles or draft your own story for the
            session feed.
          </p>
        </div>
        <div className="about-cta__actions">
          <Link to="/" className="btn btn--secondary">
            Browse Articles
          </Link>
          <Link to="/create" className="btn btn--primary">
            Write an Article
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
