import { Link } from 'react-router-dom';
import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { capitalize, formatPrice } from '../utils/format';
import ProductImage from './ProductImage';
import QuantityStepper from './QuantityStepper';
import { TrashIcon } from './Icons';

const CartItem = forwardRef(function CartItem({ item, onRemove }, ref) {
  const { updateQty } = useCart();
  const url = `/product/${item.id}`;

  return (
    <motion.li
      ref={ref}
      layout
      className="cart-item"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, transition: { duration: 0.2 } }}
    >
      <Link to={url} className="cart-item__media" tabIndex={-1} aria-hidden="true">
        <ProductImage src={item.image} alt={item.title} className="cart-item__img" />
      </Link>

      <div className="cart-item__info">
        <p className="cart-item__category">{capitalize(item.category)}</p>
        <h3 className="cart-item__title">
          <Link to={url}>{item.title}</Link>
        </h3>
        <p className="cart-item__unit">{formatPrice(item.price)} each</p>
      </div>

      <div className="cart-item__controls">
        <QuantityStepper
          value={item.qty}
          max={item.stock}
          size="sm"
          label={`Quantity of ${item.title}`}
          onChange={(qty) => updateQty(item.id, qty)}
        />
        <button type="button" className="icon-btn icon-btn--danger" onClick={() => onRemove(item)} aria-label={`Remove ${item.title} from cart`} title="Remove">
          <TrashIcon size={18} />
        </button>
      </div>

      <p className="cart-item__total">{formatPrice(item.price * item.qty)}</p>
    </motion.li>
  );
});

export default CartItem;
