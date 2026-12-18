import { Link } from 'react-router-dom';
import { useAddToCart } from '../hooks/useAddToCart';
import { capitalize, discountPercent, formatPrice } from '../utils/format';
import ProductImage from './ProductImage';
import Rating from './Rating';
import { PlusIcon } from './Icons';

/**
 * Converted from the starter HTML card (same BEM classes: .product, .product__img, .product__btn…).
 * Every card shows the same fields in the same order so the grid scans cleanly.
 */
export default function ProductCard({ product }) {
  const addToCart = useAddToCart();
  const url = `/product/${product.id}`;
  const off = discountPercent(product);
  const label = product.badge === 'New' ? 'Just in' : product.badge;

  return (
    <article className="product">
      <div className="product__frame">
        <Link to={url} className="product__media" tabIndex={-1} aria-hidden="true">
          <ProductImage src={product.image} alt={product.title} className="product__img" sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" />
        </Link>
        <button type="button" className="product__btn" onClick={() => addToCart(product, 1)} aria-label={`Add ${product.title} to cart`}>
          <PlusIcon size={18} />
          <span className="product__btn-text">Add to Cart</span>
        </button>
      </div>

      <div className="product__body">
        {/* The label row is always reserved so titles and prices line up across a row. */}
        <p className="product__label" aria-hidden={!label}>{label || '\u00a0'}</p>
        <h3 className="product__title">
          <Link to={url}>{product.title}</Link>
        </h3>
        <p className="product__category">{capitalize(product.category)}</p>
        <Rating value={product.rating} reviews={product.reviews} size={12} />
        <p className="product__prices">
          <span className="product__price">{formatPrice(product.price)}</span>
          {off > 0 && (
            <>
              <s className="product__old">{formatPrice(product.oldPrice)}</s>
              <span className="product__save">{off}% off</span>
            </>
          )}
        </p>
      </div>
    </article>
  );
}
