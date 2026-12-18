/** Centered icon + heading + text + action(s). Used for empty cart, no results, 404. */
export default function EmptyState({ icon, title, children, actions, code }) {
  return (
    <div className="empty">
      {code && <p className="empty__code" aria-hidden="true">{code}</p>}
      {icon && <div className="empty__icon">{icon}</div>}
      <h1 className="empty__title">{title}</h1>
      {children && <p className="empty__text">{children}</p>}
      {actions && <div className="empty__actions">{actions}</div>}
    </div>
  );
}
