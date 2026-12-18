import { TAX_RATE } from '../context/CartContext';
import { formatPrice, pluralize } from '../utils/format';

/** Subtotal / tax / grand total box. `children` renders below the totals (buttons, links). */
export default function CartSummary({ totalItems, subtotal, tax, total, title = 'Order summary', children }) {
  return (
    <section className="summary" aria-label={title}>
      <h2 className="summary__title">{title}</h2>
      <dl className="summary__rows">
        <div className="summary__row">
          <dt>Subtotal ({pluralize(totalItems, 'item')})</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="summary__row">
          <dt>Tax ({Math.round(TAX_RATE * 100)}%)</dt>
          <dd>{formatPrice(tax)}</dd>
        </div>
        <div className="summary__row">
          <dt>Shipping</dt>
          <dd className="summary__free">Free</dd>
        </div>
        <div className="summary__row summary__row--total">
          <dt>Grand total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      {children}
    </section>
  );
}
