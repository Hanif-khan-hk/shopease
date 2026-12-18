import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAddToCart } from '../hooks/useAddToCart';
import { useCart } from '../context/CartContext';
import { capitalize, formatPrice } from '../utils/format';
import PageTransition from '../components/PageTransition';
import ProductImage from '../components/ProductImage';
import QuantityStepper from '../components/QuantityStepper';
import RelatedProducts from '../components/RelatedProducts';
import Rating from '../components/Rating';
import EmptyState from '../components/EmptyState';
import { ArrowLeftIcon, CheckIcon } from '../components/Icons';

function DetailSkeleton() {
  return (
    <div className="detail" aria-busy="true" aria-label="Loading product">
      <div className="skeleton detail__media detail__media--skeleton" />
      <div className="detail__info">
        <div className="skeleton skeleton--text" style={{ width: '20%' }} />
        <div className="skeleton skeleton--heading" style={{ width: '70%' }} />
        <div className="skeleton skeleton--text" style={{ width: '40%' }} />
        <div className="skeleton skeleton--heading" style={{ width: '25%' }} />
        <div className="skeleton skeleton--text" style={{ width: '95%' }} />
        <div className="skeleton skeleton--text" style={{ width: '85%' }} />
        <div className="skeleton skeleton--btn" style={{ width: '60%' }} />
      </div>
    </div>
  );
}

function ProductInfo({ product }) {
  const [qty, setQty] = useState(1);
  const addToCart = useAddToCart();
  const { getQty } = useCart();
  const inCart = getQty(product.id);
  const available = Math.max(0, product.stock - inCart);

  return (
    <div className="detail">
      <div className="detail__media">
        <ProductImage src={product.image} alt={product.title} className="detail__img" eager />
      </div>

      <div className="detail__info">
        <p className="product__category">{capitalize(product.category)}</p>
        <h1 className="detail__title">{product.title}</h1>
        <Rating value={product.rating} reviews={product.reviews} size={16} />
        <p className="detail__price">{formatPrice(product.price)}</p>
        <p className="detail__desc">{product.description}</p>

        <ul className="detail__features">
          {product.features.map((f) => (
            <li key={f}>
              <CheckIcon size={16} /> {f}
            </li>
          ))}
        </ul>

        <p className={`stock${product.stock <= 8 ? ' stock--low' : ''}`}>
          {product.stock <= 8 ? `Only ${product.stock} left in stock` : 'In stock — ships in 1–2 days'}
          {inCart > 0 && <span className="stock__incart"> · {inCart} in your cart</span>}
        </p>

        <div className="detail__buy">
          <QuantityStepper value={Math.min(qty, Math.max(1, available))} max={Math.max(1, available)} onChange={setQty} />
          <button
            type="button"
            className="btn btn--primary btn--lg detail__add"
            disabled={available === 0}
            onClick={() => {
              addToCart(product, qty);
              setQty(1);
            }}
          >
            {available === 0 ? 'Max quantity in cart' : 'Add to Cart'}
          </button>
        </div>
        {inCart > 0 && (
          <Link to="/cart" className="link-btn detail__cart-link">
            Go to cart →
          </Link>
        )}
      </div>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((p) => String(p.id) === id);

  useDocumentTitle(loading ? 'Loading…' : product ? product.title : 'Product not found');

  if (!loading && !product) {
    return (
      <PageTransition>
        <EmptyState
          code="404"
          title="Product not found"
          actions={<Link to="/" className="btn btn--primary">Back to shop</Link>}
        >
          We couldn&apos;t find a product with ID “{id}”. It may have been removed, or the link is wrong.
        </EmptyState>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="breadcrumb__back">
          <ArrowLeftIcon size={16} /> Shop
        </Link>
        {product && (
          <>
            <span aria-hidden="true">/</span>
            <span>{capitalize(product.category)}</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="breadcrumb__current">{product.title}</span>
          </>
        )}
      </nav>

      {loading ? (
        <DetailSkeleton />
      ) : (
        <>
          {/* key resets the quantity selector when moving between products */}
          <ProductInfo key={product.id} product={product} />
          <RelatedProducts product={product} products={products} />
        </>
      )}
    </PageTransition>
  );
}
