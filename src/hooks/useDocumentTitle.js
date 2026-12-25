import { useEffect } from 'react';

const DEFAULT_TITLE = 'Verdant Journal — Editorial Blog';

/**
 * Sets the browser document title for the active route and restores default on unmount.
 * @param {string} title
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title || DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
