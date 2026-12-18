import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { pluralize } from '../utils/format';
import PageTransition from '../components/PageTransition';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import EmptyState from '../components/EmptyState';
import { CartIcon } from '../components/Icons';

export default function Cart() {
  useDocumentTitle('Cart');
  const { items, totalItems, subtotal, tax, total, removeItem, clearCart } = useCart();
  const { showToast } = useToast();

  if (items.length === 0) {
    return (
      <PageTransition className="page--narrow">
        <EmptyState
          icon={<CartIcon size={32} />}
          title="Your cart is empty"
          actions={<Link to="/" className="btn btn--primary">Start shopping</Link>}
        >
          Looks like you haven&apos;t added anything yet. Browse the shop and find something you love.
        </EmptyState>
      </PageTransition>
    );
  }

  const handleRemove = (item) => {
    removeItem(item.id);
    showToast(item.title, { type: 'info', title: 'Removed from cart' });
  };

  const handleClear = () => {
    clearCart();
    showToast('All items were removed.', { type: 'info', title: 'Cart cleared' });
  };

  return (
    <PageTransition className="page--narrow">
      <div className="page-head">
        <h1 className="page-title">Your cart</h1>
        <p className="page-subtitle">{pluralize(totalItems, 'item')}</p>
      </div>

      <div className="cart">
        <div className="cart__items">
          <ul className="cart__list">
            <AnimatePresence initial={false} mode="popLayout">
              {items.map((item) => (
                <CartItem key={item.id} item={item} onRemove={handleRemove} />
              ))}
            </AnimatePresence>
          </ul>
          <div className="cart__footer">
            <Link to="/" className="link-btn">← Continue shopping</Link>
            <button type="button" className="link-btn link-btn--danger" onClick={handleClear}>
              Clear cart
            </button>
          </div>
        </div>

        <CartSummary totalItems={totalItems} subtotal={subtotal} tax={tax} total={total}>
          <Link to="/checkout" className="btn btn--primary btn--block btn--lg">
            Proceed to checkout
          </Link>
        </CartSummary>
      </div>
    </PageTransition>
  );
}
