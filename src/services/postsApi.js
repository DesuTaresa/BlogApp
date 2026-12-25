const POSTS_API_URL = 'https://jsonplaceholder.typicode.com/posts';

/**
 * Custom error for post API failures with semantic classification.
 */
export class PostApiError extends Error {
  /**
   * @param {string} message
   * @param {{ code?: 'INVALID_ID' | 'NOT_FOUND' | 'HTTP_ERROR' | 'INVALID_PAYLOAD', status?: number }} [details]
   */
  constructor(message, { code = 'HTTP_ERROR', status } = {}) {
    super(message);
    this.name = 'PostApiError';
    this.code = code;
    this.status = status;
  }
}

/**
 * Validates that a route post ID parameter is a positive integer string or number.
 * @param {string | number | undefined | null} id
 * @returns {boolean}
 */
export function isValidPostId(id) {
  if (typeof id === 'number') {
    return Number.isInteger(id) && id > 0;
  }
  if (typeof id !== 'string') {
    return false;
  }
  const trimmed = id.trim();
  return /^[1-9]\d*$/.test(trimmed);
}

/**
 * Fetches all blog posts from the JSONPlaceholder API.
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<Array<{ id: number, userId: number, title: string, body: string }>>}
 */
export async function fetchPosts({ signal } = {}) {
  const response = await fetch(POSTS_API_URL, { signal });

  if (!response.ok) {
    throw new PostApiError(
      `Failed to load posts (HTTP ${response.status} ${response.statusText || 'Error'}).`,
      { code: 'HTTP_ERROR', status: response.status }
    );
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new PostApiError(
      'Unexpected API response format: expected an array of posts.',
      { code: 'INVALID_PAYLOAD' }
    );
  }

  return data;
}

/**
 * Fetches a single blog post by ID from the JSONPlaceholder API.
 * @param {string | number} id
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<{ id: number, userId: number, title: string, body: string }>}
 */
export async function fetchPostById(id, { signal } = {}) {
  if (!isValidPostId(id)) {
    throw new PostApiError(
      `Invalid article ID "${id ?? ''}". Article IDs must be positive whole numbers.`,
      { code: 'INVALID_ID' }
    );
  }

  const normalizedId = String(id).trim();
  const response = await fetch(`${POSTS_API_URL}/${normalizedId}`, { signal });

  if (response.status === 404) {
    throw new PostApiError(
      `No article found with ID #${normalizedId}.`,
      { code: 'NOT_FOUND', status: 404 }
    );
  }

  if (!response.ok) {
    throw new PostApiError(
      `Failed to load article (HTTP ${response.status} ${response.statusText || 'Error'}).`,
      { code: 'HTTP_ERROR', status: response.status }
    );
  }

  const data = await response.json();

  if (
    !data ||
    typeof data.id !== 'number' ||
    typeof data.title !== 'string' ||
    typeof data.body !== 'string'
  ) {
    throw new PostApiError(
      `No article found with ID #${normalizedId}.`,
      { code: 'NOT_FOUND', status: 404 }
    );
  }

  return data;
}
