import ProductCard from './ProductCard';
import { capitalize } from '../utils/format';

/** Up to `limit` other products from the same category. Renders nothing if there are none. */
export default function RelatedProducts({ product, products, limit = 4 }) {
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
  if (!related.length) return null;

  return (
    <section className="related" aria-labelledby="related-title">
      <h2 id="related-title" className="section-title">
        More from {capitalize(product.category)}
      </h2>
      <div className="products">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
