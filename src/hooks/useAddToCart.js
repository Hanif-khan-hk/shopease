import { useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

/** Adds a product to the cart and shows a toast describing what happened. */
export function useAddToCart() {
  const { addItem, getQty } = useCart();
  const { showToast } = useToast();

  return useCallback(
    (product, qty = 1) => {
      const inCart = getQty(product.id);
      const room = product.stock - inCart;

      if (room <= 0) {
        showToast(`You already have all ${product.stock} in your cart.`, {
          type: 'info',
          title: 'Stock limit reached',
          action: { label: 'View cart', to: '/cart' },
        });
        return;
      }

      const added = Math.min(qty, room);
      addItem(product, added);
      showToast(`${added} × ${product.title}`, {
        title: 'Added to cart',
        image: product.image,
        action: { label: 'View cart', to: '/cart' },
      });
    },
    [addItem, getQty, showToast],
  );
}
