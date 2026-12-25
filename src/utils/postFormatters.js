/**
 * Capitalizes the first character of a post title for consistent editorial display.
 * @param {string} title
 * @returns {string}
 */
export function formatTitle(title) {
  if (typeof title !== 'string') return '';
  const trimmed = title.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

/**
 * Generates a clean single-line excerpt trimmed on a word boundary.
 * @param {string} body
 * @param {number} [maxLength=145]
 * @returns {string}
 */
export function createExcerpt(body, maxLength = 145) {
  if (typeof body !== 'string') return '';
  const normalized = body.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;

  const sliced = normalized.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const cutoff = lastSpace > Math.floor(maxLength * 0.6) ? lastSpace : maxLength;
  return `${sliced.slice(0, cutoff).trimEnd()}…`;
}

/**
 * Estimates reading time in minutes based on word count.
 * @param {string} body
 * @returns {number}
 */
export function estimateReadingTime(body) {
  if (typeof body !== 'string') return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

/**
 * Returns the display author label for a post.
 * @param {{ author?: string, userId?: number }} post
 * @returns {string}
 */
export function formatAuthorName(post) {
  if (post?.author && typeof post.author === 'string' && post.author.trim()) {
    return post.author.trim();
  }
  return `Author #${post?.userId ?? 1}`;
}
