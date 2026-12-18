import { Link } from 'react-router-dom';
import { useAddToCart } from '../hooks/useAddToCart';
import { capitalize, formatPrice } from '../utils/format';
import ProductImage from './ProductImage';
import Rating from './Rating';

/** Converted from the starter HTML card — same BEM class names (.product, .product__img, …). */
export default function ProductCard({ product }) {
  const addToCart = useAddToCart();
  const url = `/product/${product.id}`;

  return (
    <article className="product">
      <Link to={url} className="product__media" tabIndex={-1} aria-hidden="true">
        <ProductImage src={product.image} alt={product.title} className="product__img" />
        {product.stock <= 8 && <span className="product__tag">Only {product.stock} left</span>}
      </Link>
      <div className="product__body">
        <p className="product__category">{capitalize(product.category)}</p>
        <h3 className="product__title">
          <Link to={url}>{product.title}</Link>
        </h3>
        <Rating value={product.rating} reviews={product.reviews} size={13} />
        <p className="product__price">{formatPrice(product.price)}</p>
        <button type="button" className="product__btn" onClick={() => addToCart(product, 1)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}
