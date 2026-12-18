/** Section title with an optional supporting line and right-aligned content (links, counts). */
export default function SectionHeading({ title, sub, id, children }) {
  return (
    <div className="section-heading">
      <div>
        <h2 id={id} className="section-heading__title">{title}</h2>
        {sub && <p className="section-heading__sub">{sub}</p>}
      </div>
      {children && <div className="section-heading__aside">{children}</div>}
    </div>
  );
}
