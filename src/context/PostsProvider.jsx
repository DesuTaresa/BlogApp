import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchPosts } from '../services/postsApi.js';
import { PostsContext } from './postsContextValue.js';

function PostsProvider({ children }) {
  const [apiPosts, setApiPosts] = useState([]);
  const [createdPosts, setCreatedPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        const fetchedPosts = await fetchPosts({ signal: controller.signal });
        if (!controller.signal.aborted) {
          setApiPosts(fetchedPosts);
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

  const retryLoadPosts = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setRetryCount((prev) => prev + 1);
  }, []);

  const addLocalPost = useCallback(
    (submittedPost) => {
      setCreatedPosts((prevCreated) => {
        const highestExistingId = Math.max(
          100,
          ...prevCreated.map((post) => Number(post.id) || 0),
          ...apiPosts.map((post) => Number(post.id) || 0)
        );
        const uniqueId = Math.max(
          highestExistingId + 1,
          Number(submittedPost.id) || 101
        );

        const normalizedPost = {
          ...submittedPost,
          id: uniqueId,
          isLocal: true,
        };

        return [normalizedPost, ...prevCreated];
      });
    },
    [apiPosts]
  );

  const posts = useMemo(
    () => [...createdPosts, ...apiPosts],
    [createdPosts, apiPosts]
  );

  const findLocalPostById = useCallback(
    (id) => createdPosts.find((post) => String(post.id) === String(id)) || null,
    [createdPosts]
  );

  const value = useMemo(
    () => ({
      posts,
      isLoading,
      error,
      retryLoadPosts,
      addLocalPost,
      findLocalPostById,
    }),
    [posts, isLoading, error, retryLoadPosts, addLocalPost, findLocalPostById]
  );

  return (
    <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
  );
}

export default PostsProvider;
