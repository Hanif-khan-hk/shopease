/** Placeholder shown while products "load". Mirrors the card layout to avoid layout shift. */
export default function ProductCardSkeleton() {
  return (
    <div className="product product--skeleton" aria-hidden="true">
      <div className="skeleton product__img" />
      <div className="product__body">
        <div className="skeleton skeleton--title" style={{ width: '75%' }} />
        <div className="skeleton skeleton--text" style={{ width: '40%' }} />
        <div className="skeleton skeleton--text" style={{ width: '50%' }} />
        <div className="skeleton skeleton--title" style={{ width: '30%' }} />
      </div>
    </div>
  );
}
