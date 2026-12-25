import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePosts } from '../context/postsContextValue.js';
import { createPost } from '../services/postsApi.js';
import {
  POST_VALIDATION_RULES,
  hasFormErrors,
  validatePostField,
  validatePostForm,
} from '../utils/postValidation.js';
import './CreatePostPage.css';

const INITIAL_VALUES = {
  title: '',
  author: '',
  content: '',
};

const INITIAL_ERRORS = {
  title: '',
  author: '',
  content: '',
};

const INITIAL_TOUCHED = {
  title: false,
  author: false,
  content: false,
};

function CreatePostPage() {
  const navigate = useNavigate();
  const { addLocalPost } = usePosts();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (submitError) {
      setSubmitError(null);
    }

    if (touched[name] || errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validatePostField(name, value),
      }));
    }
  };

  const handleFieldBlur = (event) => {
    const { name, value } = event.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validatePostField(name, value),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validatePostForm(values);
    setTouched({
      title: true,
      author: true,
      content: true,
    });
    setErrors(validationErrors);
    setSubmitError(null);

    if (hasFormErrors(validationErrors)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const createdPost = await createPost({
        title: values.title,
        author: values.author,
        body: values.content,
      });

      addLocalPost(createdPost);
      navigate('/', {
        state: {
          publishedPostTitle: createdPost.title,
        },
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to publish your article right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldError = (fieldName) =>
    touched[fieldName] && errors[fieldName] ? errors[fieldName] : '';

  const titleError = getFieldError('title');
  const authorError = getFieldError('author');
  const contentError = getFieldError('content');

  return (
    <section className="create-page" aria-labelledby="create-heading">
      <Link to="/" className="back-link">
        &larr; Back to all articles
      </Link>

      <div className="create-card">
        <header className="create-card__header">
          <span className="eyebrow">New Article</span>
          <h1 id="create-heading" className="page-title">
            Publish a Story
          </h1>
          <p className="page-lead">
            Compose an article for Verdant Journal. Complete all fields below
            before submitting.
          </p>
        </header>

        <aside className="simulation-note" role="note">
          <p className="simulation-note__title">
            API Persistence Note (JSONPlaceholder)
          </p>
          <p className="simulation-note__text">
            JSONPlaceholder simulates <code>POST</code> requests and returns a
            created response without saving new posts on its server. When you
            publish, your article is added immediately to local application state
            so it appears at the top of the home feed for this session (and
            resets on a full page reload).
          </p>
        </aside>

        {submitError && (
          <div className="form-alert" role="alert">
            <strong>Submission failed:</strong> {submitError}
          </div>
        )}

        <form className="post-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <div className="form-field__label-row">
              <label htmlFor="post-title" className="form-field__label">
                Article Title <span className="form-field__required">*</span>
              </label>
              <span className="form-field__counter">
                {values.title.trim().length} / {POST_VALIDATION_RULES.titleMax}
              </span>
            </div>
            <input
              id="post-title"
              name="title"
              type="text"
              className={`form-field__input ${
                titleError ? 'form-field__input--error' : ''
              }`}
              placeholder="e.g., Designing Calm Editorial Interfaces"
              value={values.title}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              disabled={isSubmitting}
              aria-invalid={Boolean(titleError)}
              aria-describedby={titleError ? 'post-title-error' : undefined}
            />
            {titleError && (
              <p id="post-title-error" className="form-field__error" role="alert">
                {titleError}
              </p>
            )}
          </div>

          <div className="form-field">
            <div className="form-field__label-row">
              <label htmlFor="post-author" className="form-field__label">
                Author Name <span className="form-field__required">*</span>
              </label>
              <span className="form-field__counter">
                {values.author.trim().length} / {POST_VALIDATION_RULES.authorMax}
              </span>
            </div>
            <input
              id="post-author"
              name="author"
              type="text"
              className={`form-field__input ${
                authorError ? 'form-field__input--error' : ''
              }`}
              placeholder="e.g., Elena Vance"
              value={values.author}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              disabled={isSubmitting}
              aria-invalid={Boolean(authorError)}
              aria-describedby={authorError ? 'post-author-error' : undefined}
            />
            {authorError && (
              <p
                id="post-author-error"
                className="form-field__error"
                role="alert"
              >
                {authorError}
              </p>
            )}
          </div>

          <div className="form-field">
            <div className="form-field__label-row">
              <label htmlFor="post-content" className="form-field__label">
                Article Content <span className="form-field__required">*</span>
              </label>
              <span className="form-field__counter">
                {values.content.trim().length} /{' '}
                {POST_VALIDATION_RULES.contentMax}
              </span>
            </div>
            <textarea
              id="post-content"
              name="content"
              rows={8}
              className={`form-field__textarea ${
                contentError ? 'form-field__input--error' : ''
              }`}
              placeholder="Write your full article here (minimum 20 characters)..."
              value={values.content}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              disabled={isSubmitting}
              aria-invalid={Boolean(contentError)}
              aria-describedby={contentError ? 'post-content-error' : undefined}
            />
            {contentError && (
              <p
                id="post-content-error"
                className="form-field__error"
                role="alert"
              >
                {contentError}
              </p>
            )}
          </div>

          <div className="form-actions">
            <Link to="/" className="btn btn--secondary">
              Cancel
            </Link>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Publishing...' : 'Publish Article'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default CreatePostPage;
