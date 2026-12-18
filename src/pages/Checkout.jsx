import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatPrice } from '../utils/format';
import PageTransition from '../components/PageTransition';
import CheckoutForm from '../components/CheckoutForm';
import CartSummary from '../components/CartSummary';
import EmptyState from '../components/EmptyState';
import ProductImage from '../components/ProductImage';
import { CartIcon } from '../components/Icons';

const PROCESSING_MS = 900;

const makeOrderId = () => `SE-${Date.now().toString(36).toUpperCase().slice(-6)}`;

function SuccessScreen({ order }) {
  return (
    <div className="success">
      <motion.svg
        className="success__check"
        viewBox="0 0 52 52"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        aria-hidden="true"
      >
        <circle cx="26" cy="26" r="25" />
        <motion.path
          d="M14 27l8 8 16-17"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.25, duration: 0.4, ease: 'easeOut' }}
        />
      </motion.svg>
      <h1 className="success__title">Thank you, {order.customer.name.split(' ')[0]}!</h1>
      <p className="success__text">
        Your order <strong>{order.id}</strong> has been placed. A confirmation has been sent to{' '}
        <strong>{order.customer.email}</strong>.
      </p>

      <div className="success__card">
        <ul className="success__items">
          {order.items.map((i) => (
            <li key={i.id}>
              <span>{i.qty} × {i.title}</span>
              <span>{formatPrice(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="success__total">
          <span>Total paid (incl. tax)</span>
          <strong>{formatPrice(order.total)}</strong>
        </div>
        <p className="success__address">
          Shipping to: <span>{order.customer.address}</span>
        </p>
      </div>

      <Link to="/" className="btn btn--primary btn--lg">Continue shopping</Link>
    </div>
  );
}

export default function Checkout() {
  const { items, totalItems, subtotal, tax, total, clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const timer = useRef();

  useDocumentTitle(order ? 'Order confirmed' : 'Checkout');
  useEffect(() => () => clearTimeout(timer.current), []);

  const handleSubmit = (customer) => {
    setSubmitting(true);
    // Simulate a payment / API call before confirming.
    timer.current = setTimeout(() => {
      setOrder({ id: makeOrderId(), customer, items, subtotal, tax, total });
      clearCart();
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, PROCESSING_MS);
  };

  if (order) {
    return (
      <PageTransition className="page--narrow">
        <SuccessScreen order={order} />
      </PageTransition>
    );
  }

  if (items.length === 0) {
    return (
      <PageTransition className="page--narrow">
        <EmptyState
          icon={<CartIcon size={32} />}
          title="Nothing to check out"
          actions={<Link to="/" className="btn btn--primary">Browse products</Link>}
        >
          Your cart is empty. Add a few items and come back here to place your order.
        </EmptyState>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="page--narrow">
      <div className="page-head">
        <h1 className="page-title">Checkout</h1>
        <p className="page-subtitle">
          <Link to="/cart" className="link-btn">← Back to cart</Link>
        </p>
      </div>

      <div className="checkout">
        <CheckoutForm onSubmit={handleSubmit} submitting={submitting} />

        <CartSummary totalItems={totalItems} subtotal={subtotal} tax={tax} total={total}>
          <ul className="summary__items">
            {items.map((i) => (
              <li key={i.id} className="summary__item">
                <ProductImage src={i.image} alt={i.title} className="summary__thumb" />
                <span className="summary__item-name">
                  {i.title}
                  <small>Qty {i.qty}</small>
                </span>
                <span>{formatPrice(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
        </CartSummary>
      </div>
    </PageTransition>
  );
}
