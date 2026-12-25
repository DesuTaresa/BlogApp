import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PostCard from '../components/PostCard.jsx';
import StatusPanel from '../components/StatusPanel.jsx';
import { usePosts } from '../context/postsContextValue.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { filterPosts } from '../utils/postFilters.js';
import { formatTitle } from '../utils/postFormatters.js';
import './HomePage.css';

const SKELETON_COUNT = 6;

function HomePage() {
  useDocumentTitle('Verdant Journal — Editorial Blog');

  const { posts, isLoading, error, retryLoadPosts } = usePosts();
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const publishedPostTitle = location.state?.publishedPostTitle || '';

  const dismissPublishedBanner = () => {
    navigate('.', { replace: true, state: null });
  };

  const normalizedQuery = searchQuery.trim();
  const filteredPosts = useMemo(
    () => filterPosts(posts, searchQuery),
    [posts, searchQuery]
  );

  const renderContent = () => {
    if (isLoading && posts.length === 0) {
      return (
        <div className="posts-state" role="status" aria-live="polite">
          <p className="posts-state__loading-text">Loading articles...</p>
          <div className="posts-grid" aria-hidden="true">
            {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <div key={index} className="post-skeleton">
                <div className="skeleton-bar skeleton-bar--short" />
                <div className="skeleton-bar skeleton-bar--title" />
                <div className="skeleton-bar skeleton-bar--body" />
                <div className="skeleton-bar skeleton-bar--body-short" />
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (error && posts.length === 0) {
      return (
        <StatusPanel
          variant="error"
          title="Unable to load articles"
          message={error}
        >
          <button
            type="button"
            className="btn btn--primary"
            onClick={retryLoadPosts}
          >
            Try Again
          </button>
        </StatusPanel>
      );
    }

    if (posts.length === 0) {
      return (
        <StatusPanel
          title="No articles published yet"
          message="There are currently no articles returned from the feed."
        >
          <button
            type="button"
            className="btn btn--secondary"
            onClick={retryLoadPosts}
          >
            Refresh Feed
          </button>
        </StatusPanel>
      );
    }

    if (filteredPosts.length === 0) {
      return (
        <StatusPanel
          title="No matching articles"
          message={`No articles matched "${normalizedQuery}". Try a different keyword or clear the search filter.`}
        >
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => setSearchQuery('')}
          >
            Clear Search
          </button>
        </StatusPanel>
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
              placeholder="Search articles by title, author, or content..."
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
