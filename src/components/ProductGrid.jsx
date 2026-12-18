import { AnimatePresence, motion } from 'framer-motion';
import ProductCard from './ProductCard';
import ProductCardSkeleton from './ProductCardSkeleton';

const ease = [0.22, 1, 0.36, 1];

export default function ProductGrid({ products, loading = false, skeletonCount = 8 }) {
  if (loading) {
    return (
      <div className="products" aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // Quiet motion: cards fade in, and the grid re-flows smoothly when filters change.
  return (
    <div className="products">
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((product) => (
          <motion.div
            key={product.id}
            layout="position"
            className="products__item"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.3, ease }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
