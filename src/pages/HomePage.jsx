import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard.jsx';
import { fetchPosts } from '../services/postsApi.js';
import './HomePage.css';

const SKELETON_COUNT = 6;

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        const fetchedPosts = await fetchPosts({ signal: controller.signal });
        if (!controller.signal.aborted) {
          setPosts(fetchedPosts);
        }
      } catch (err) {
        if (err.name === 'AbortError' || controller.signal.aborted) {
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load articles right now. Please try again.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadPosts();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  const handleRetry = () => {
    setIsLoading(true);
    setError(null);
    setRetryCount((prev) => prev + 1);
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
    if (isLoading) {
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

    if (error) {
      return (
        <div className="state-panel state-panel--error" role="alert">
          <h2 className="state-panel__title">Unable to load articles</h2>
          <p className="state-panel__message">{error}</p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleRetry}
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
            onClick={handleRetry}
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
      </div>

      <section className="feed-section" aria-labelledby="feed-heading">
        <div className="feed-toolbar">
          <div className="feed-toolbar__header">
            <h2 id="feed-heading" className="feed-toolbar__title">
              Latest Articles
            </h2>
            {!isLoading && !error && (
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
              disabled={isLoading || Boolean(error)}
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
