import { createContext, useContext } from 'react';

export const PostsContext = createContext(null);

export function usePosts() {
  const context = useContext(PostsContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostsProvider.');
  }
  return context;
}
