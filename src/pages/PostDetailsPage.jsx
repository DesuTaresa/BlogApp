import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePosts } from '../context/postsContextValue.js';
import { fetchPostById } from '../services/postsApi.js';
import {
  estimateReadingTime,
  formatAuthorName,
  formatTitle,
} from '../utils/postFormatters.js';
import './PostDetailsPage.css';

function PostDetailsPage() {
  const { id } = useParams();
  const { findLocalPostById } = usePosts();
  const localPost = findLocalPostById(id);

  const [retryCount, setRetryCount] = useState(0);
  const requestKey = `${id ?? ''}:${retryCount}`;
  const [fetchState, setFetchState] = useState({
    key: null,
    post: null,
    error: null,
  });

  const isLoading = !localPost && fetchState.key !== requestKey;
  const post = localPost || (isLoading ? null : fetchState.post);
  const error = localPost || isLoading ? null : fetchState.error;

  useEffect(() => {
    if (localPost) {
      return undefined;
    }

    const controller = new AbortController();

    async function loadPost() {
      try {
        const fetchedPost = await fetchPostById(id, {
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setFetchState({
            key: requestKey,
            post: fetchedPost,
            error: null,
          });
        }
      } catch (err) {
        if (err.name === 'AbortError' || controller.signal.aborted) {
          return;
        }
        setFetchState({
          key: requestKey,
          post: null,
          error: {
            code: err.code || 'HTTP_ERROR',
            message:
              err instanceof Error
                ? err.message
                : 'Unable to load this article right now.',
          },
        });
      }
    }

    loadPost();

    return () => {
      controller.abort();
    };
  }, [id, localPost, requestKey]);

  useEffect(() => {
    if (post?.title) {
      document.title = `${formatTitle(post.title)} — Verdant Journal`;
      return () => {
        document.title = 'Verdant Journal — Editorial Blog';
      };
    }
    return undefined;
  }, [post]);

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
  };

  const renderErrorView = () => {
    const isInvalidId = error.code === 'INVALID_ID';
    const isNotFound = error.code === 'NOT_FOUND';

    let heading = 'Unable to load article';
    let badge = 'API Error';

    if (isInvalidId) {
      heading = 'Invalid article ID';
      badge = 'Invalid Request';
    } else if (isNotFound) {
      heading = 'Article not found';
      badge = '404 Not Found';
    }

    return (
      <div className="detail-state detail-state--error" role="alert">
        <span className="detail-state__badge">{badge}</span>
        <h1 className="page-title">{heading}</h1>
        <p className="detail-state__message">{error.message}</p>
        <div className="detail-state__actions">
          {!isInvalidId && !isNotFound && (
            <button
              type="button"
              className="btn btn--primary"
              onClick={handleRetry}
            >
              Try Again
            </button>
          )}
          <Link to="/" className="btn btn--secondary">
            Return to Home
          </Link>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <section className="detail-page" aria-label="Loading article">
        <Link to="/" className="back-link">
          &larr; Back to all articles
        </Link>
        <div className="detail-skeleton" role="status" aria-live="polite">
          <span className="detail-skeleton__label">Loading article...</span>
          <div className="post-skeleton__bar post-skeleton__bar--short" />
          <div className="post-skeleton__bar post-skeleton__bar--title" />
          <div className="post-skeleton__bar post-skeleton__bar--body" />
          <div className="post-skeleton__bar post-skeleton__bar--body" />
          <div className="post-skeleton__bar post-skeleton__bar--body-short" />
        </div>
      </section>
    );
  }

  if (error || !post) {
    return (
      <section className="detail-page">
        <Link to="/" className="back-link">
          &larr; Back to all articles
        </Link>
        {renderErrorView()}
      </section>
    );
  }

  const formattedTitle = formatTitle(post.title);
  const readingMinutes = estimateReadingTime(post.body);
  const authorName = formatAuthorName(post);
  const authorInitial = authorName.charAt(0).toUpperCase() || 'A';
  const paragraphs = post.body
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="detail-page" aria-labelledby="article-title">
      <Link to="/" className="back-link">
        &larr; Back to all articles
      </Link>

      <article className="article-detail">
        <header className="article-detail__header">
          <div className="article-detail__meta-top">
            <span className="post-card__badge">Article #{post.id}</span>
            {post.isLocal && (
              <span className="post-card__badge post-card__badge--new">
                Published in Session
              </span>
            )}
            <span className="article-detail__read-time">
              {readingMinutes} min read
            </span>
          </div>

          <h1 id="article-title" className="article-detail__title">
            {formattedTitle}
          </h1>

          <div className="article-detail__byline">
            <span className="article-detail__avatar" aria-hidden="true">
              {authorInitial}
            </span>
            <span className="article-detail__author">{authorName}</span>
            <span aria-hidden="true">&middot;</span>
            <span>Contributor ID: {post.userId}</span>
            <span aria-hidden="true">&middot;</span>
            <span>Post #{post.id}</span>
          </div>
        </header>

        <div className="article-detail__body">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <footer className="article-detail__footer">
          <Link to="/" className="btn btn--secondary">
            &larr; All Articles
          </Link>

          {!post.isLocal && (
            <div className="article-detail__pager">
              {post.id > 1 && (
                <Link
                  to={`/posts/${post.id - 1}`}
                  className="btn btn--secondary"
                >
                  &larr; Previous
                </Link>
              )}
              {post.id < 100 && (
                <Link
                  to={`/posts/${post.id + 1}`}
                  className="btn btn--primary"
                >
                  Next &rarr;
                </Link>
              )}
            </div>
          )}
        </footer>
      </article>
    </section>
  );
}

export default PostDetailsPage;
