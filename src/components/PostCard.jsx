import { Link } from 'react-router-dom';
import {
  createExcerpt,
  estimateReadingTime,
  formatAuthorName,
  formatTitle,
} from '../utils/postFormatters.js';
import './PostCard.css';

function PostCard({ post }) {
  const title = formatTitle(post.title);
  const excerpt = createExcerpt(post.body);
  const readingMinutes = estimateReadingTime(post.body);
  const author = formatAuthorName(post);
  const authorInitial = author.charAt(0).toUpperCase() || 'A';
  const postUrl = `/posts/${post.id}`;

  return (
    <article className="post-card">
      <div className="post-card__accent-line" aria-hidden="true" />

      <div className="post-card__meta">
        <div className="post-card__badges">
          <span className="post-card__badge">Article #{post.id}</span>
          {post.isLocal && (
            <span className="post-card__badge post-card__badge--new">New</span>
          )}
        </div>
        <span className="post-card__read-time">{readingMinutes} min read</span>
      </div>

      <h2 className="post-card__title">
        <Link to={postUrl} className="post-card__title-link">
          {title}
        </Link>
      </h2>
      <p className="post-card__excerpt">{excerpt}</p>

      <footer className="post-card__footer">
        <span className="post-card__author-wrap">
          <span className="post-card__avatar" aria-hidden="true">
            {authorInitial}
          </span>
          <span className="post-card__author">{author}</span>
        </span>
        <Link to={postUrl} className="post-card__read-link">
          Read article <span aria-hidden="true">&rarr;</span>
        </Link>
      </footer>
    </article>
  );
}

export default PostCard;
