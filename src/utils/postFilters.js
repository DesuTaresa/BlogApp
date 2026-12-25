import { formatAuthorName } from './postFormatters.js';

/**
 * Filters posts by matching search query against title, body, or displayed author.
 * @param {Array<{ id: number, userId?: number, title?: string, body?: string, author?: string }>} posts
 * @param {string} searchQuery
 * @returns {Array}
 */
export function filterPosts(posts, searchQuery) {
  if (!Array.isArray(posts)) return [];
  const normalizedQuery =
    typeof searchQuery === 'string' ? searchQuery.trim().toLowerCase() : '';

  if (!normalizedQuery) {
    return posts;
  }

  return posts.filter((post) => {
    const title = (post.title || '').toLowerCase();
    const body = (post.body || '').toLowerCase();
    const author = formatAuthorName(post).toLowerCase();

    return (
      title.includes(normalizedQuery) ||
      body.includes(normalizedQuery) ||
      author.includes(normalizedQuery)
    );
  });
}
