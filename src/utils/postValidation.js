export const POST_VALIDATION_RULES = {
  titleMin: 5,
  titleMax: 120,
  authorMin: 2,
  authorMax: 60,
  contentMin: 20,
  contentMax: 5000,
};

/**
 * Validates a single create-post form field.
 * @param {'title' | 'author' | 'content'} fieldName
 * @param {string} value
 * @returns {string} Error message or empty string when valid.
 */
export function validatePostField(fieldName, value) {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  switch (fieldName) {
    case 'title': {
      if (!trimmed) {
        return 'Title is required.';
      }
      if (trimmed.length < POST_VALIDATION_RULES.titleMin) {
        return `Title must be at least ${POST_VALIDATION_RULES.titleMin} characters.`;
      }
      if (trimmed.length > POST_VALIDATION_RULES.titleMax) {
        return `Title must be ${POST_VALIDATION_RULES.titleMax} characters or fewer.`;
      }
      return '';
    }

    case 'author': {
      if (!trimmed) {
        return 'Author name is required.';
      }
      if (trimmed.length < POST_VALIDATION_RULES.authorMin) {
        return `Author name must be at least ${POST_VALIDATION_RULES.authorMin} characters.`;
      }
      if (trimmed.length > POST_VALIDATION_RULES.authorMax) {
        return `Author name must be ${POST_VALIDATION_RULES.authorMax} characters or fewer.`;
      }
      return '';
    }

    case 'content': {
      if (!trimmed) {
        return 'Article content is required.';
      }
      if (trimmed.length < POST_VALIDATION_RULES.contentMin) {
        return `Content must be at least ${POST_VALIDATION_RULES.contentMin} characters.`;
      }
      if (trimmed.length > POST_VALIDATION_RULES.contentMax) {
        return `Content must be ${POST_VALIDATION_RULES.contentMax} characters or fewer.`;
      }
      return '';
    }

    default:
      return '';
  }
}

/**
 * Validates all fields of the create-post form.
 * @param {{ title: string, author: string, content: string }} values
 * @returns {{ title: string, author: string, content: string }}
 */
export function validatePostForm(values) {
  return {
    title: validatePostField('title', values?.title ?? ''),
    author: validatePostField('author', values?.author ?? ''),
    content: validatePostField('content', values?.content ?? ''),
  };
}

/**
 * Checks whether an errors object has any active validation message.
 * @param {Record<string, string>} errors
 * @returns {boolean}
 */
export function hasFormErrors(errors) {
  return Object.values(errors).some(Boolean);
}
