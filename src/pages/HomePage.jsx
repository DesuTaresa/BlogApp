import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PostCard from '../components/PostCard.jsx';
import { usePosts } from '../context/postsContextValue.js';
import { formatTitle } from '../utils/postFormatters.js';
import './HomePage.css';

const SKELETON_COUNT = 6;

function HomePage() {
  const { posts, isLoading, error, retryLoadPosts } = usePosts();
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const publishedPostTitle = location.state?.publishedPostTitle || '';

  const dismissPublishedBanner = () => {
    navigate('.', { replace: true, state: null });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = normalizedQuery
    ? posts.filter((post) => {
        const title = (post.title || '').toLowerCase();
        const body = (post.body || '').toLowerCase();
        const author = (post.author || '').toLowerCase();
        return (
          title.includes(normalizedQuery) ||
          body.includes(normalizedQuery) ||
          author.includes(normalizedQuery)
        );
      })
    : posts;

  const renderContent = () => {
    if (isLoading && posts.length === 0) {
      return (
        <div className="posts-state" role="status" aria-live="polite">
          <p className="posts-state__loading-text">Loading articles...</p>
          <div className="posts-grid" aria-hidden="true">
            {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <div key={index} className="post-skeleton">
                <div className="post-skeleton__bar post-skeleton__bar--short" />
                <div className="post-skeleton__bar post-skeleton__bar--title" />
                <div className="post-skeleton__bar post-skeleton__bar--body" />
                <div className="post-skeleton__bar post-skeleton__bar--body-short" />
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (error && posts.length === 0) {
      return (
        <div className="state-panel state-panel--error" role="alert">
          <h2 className="state-panel__title">Unable to load articles</h2>
          <p className="state-panel__message">{error}</p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={retryLoadPosts}
          >
            Try Again
          </button>
        </div>
      );
    }

    if (posts.length === 0) {
      return (
        <div className="state-panel" role="status">
          <h2 className="state-panel__title">No articles published yet</h2>
          <p className="state-panel__message">
            There are currently no articles returned from the feed.
          </p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={retryLoadPosts}
          >
            Refresh Feed
          </button>
        </div>
      );
    }

    if (filteredPosts.length === 0) {
      return (
        <div className="state-panel" role="status">
          <h2 className="state-panel__title">No matching articles</h2>
          <p className="state-panel__message">
            No articles matched &ldquo;{searchQuery.trim()}&rdquo;. Try a
            different keyword or clear the search filter.
          </p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => setSearchQuery('')}
          >
            Clear Search
          </button>
        </div>
      );
    }

    return (
      <div className="posts-grid">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    );
  };

  return (
    <section className="page-section" aria-labelledby="home-heading">
      <div className="editorial-hero">
        <span className="eyebrow">Editorial Journal</span>
        <h1 id="home-heading" className="page-title">
          Ideas worth reading, written with clarity.
        </h1>
        <p className="page-lead">
          Explore curated essays, dispatches, and community articles fetched
          live from the Verdant Journal publication feed.
        </p>
        <div className="hero-actions">
          <Link to="/create" className="btn btn--primary">
            Write an Article
          </Link>
          <Link to="/about" className="btn btn--secondary">
            About This Publication
          </Link>
        </div>
      </div>

      {publishedPostTitle && (
        <div className="publish-banner" role="status" aria-live="polite">
          <div>
            <p className="publish-banner__title">Article published!</p>
            <p className="publish-banner__text">
              &ldquo;{formatTitle(publishedPostTitle)}&rdquo; has been added to
              your session feed below.
            </p>
          </div>
          <button
            type="button"
            className="publish-banner__close"
            onClick={dismissPublishedBanner}
            aria-label="Dismiss notification"
          >
            Dismiss
          </button>
        </div>
      )}

      {error && posts.length > 0 && (
        <div className="publish-banner publish-banner--warning" role="alert">
          <p className="publish-banner__text">
            Could not load remote feed ({error}). Showing your session posts.
          </p>
          <button
            type="button"
            className="publish-banner__close"
            onClick={retryLoadPosts}
          >
            Retry
          </button>
        </div>
      )}

      <section className="feed-section" aria-labelledby="feed-heading">
        <div className="feed-toolbar">
          <div className="feed-toolbar__header">
            <h2 id="feed-heading" className="feed-toolbar__title">
              Latest Articles
            </h2>
            {(!isLoading || posts.length > 0) && !(error && posts.length === 0) && (
              <p className="feed-toolbar__count">
                {normalizedQuery
                  ? `Showing ${filteredPosts.length} of ${posts.length} articles`
                  : `${posts.length} articles`}
              </p>
            )}
          </div>

          <div className="search-box">
            <label htmlFor="post-search" className="sr-only">
              Search articles
            </label>
            <svg
              className="search-box__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              id="post-search"
              type="search"
              className="search-box__input"
              placeholder="Search articles by title or content..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              disabled={(isLoading || Boolean(error)) && posts.length === 0}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-box__clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {renderContent()}
      </section>
    </section>
  );
}

export default HomePage;
