const POSTS_API_URL = 'https://jsonplaceholder.typicode.com/posts';

/**
 * Fetches all blog posts from the JSONPlaceholder API.
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<Array<{ id: number, userId: number, title: string, body: string }>>}
 */
export async function fetchPosts({ signal } = {}) {
  const response = await fetch(POSTS_API_URL, { signal });

  if (!response.ok) {
    throw new Error(
      `Failed to load posts (HTTP ${response.status} ${response.statusText || 'Error'}).`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Unexpected API response format: expected an array of posts.');
  }

  return data;
}
