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

  return (
    <article className="post-card">
      <div className="post-card__meta">
        <span className="post-card__badge">Article #{post.id}</span>
        <span className="post-card__read-time">{readingMinutes} min read</span>
      </div>

      <h2 className="post-card__title">{title}</h2>
      <p className="post-card__excerpt">{excerpt}</p>

      <footer className="post-card__footer">
        <span className="post-card__author">{author}</span>
      </footer>
    </article>
  );
}

export default PostCard;
