import './StatusPanel.css';

/**
 * Reusable editorial feedback panel for empty, invalid, and error states.
 */
function StatusPanel({
  variant = 'neutral',
  badge,
  title,
  headingLevel = 'h2',
  message,
  children,
}) {
  const HeadingTag = headingLevel;
  const isError = variant === 'error';

  return (
    <div
      className={isError ? 'status-panel status-panel--error' : 'status-panel'}
      role={isError ? 'alert' : 'status'}
    >
      {badge && <span className="status-panel__badge">{badge}</span>}
      <HeadingTag className="status-panel__title">{title}</HeadingTag>
      {message && <p className="status-panel__message">{message}</p>}
      {children && <div className="status-panel__actions">{children}</div>}
    </div>
  );
}

export default StatusPanel;
