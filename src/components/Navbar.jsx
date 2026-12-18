import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { BagIcon, CartIcon, MoonIcon, SunIcon } from './Icons';

const navClass = ({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`;

export default function Navbar() {
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  // Product pages belong to the shop, so keep "Shop" highlighted there too.
  const onProductPage = useLocation().pathname.startsWith('/product/');

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="brand" aria-label="ShopEase home">
          <span className="brand__mark"><BagIcon size={18} /></span>
          <span className="brand__name">Shop<span>Ease</span></span>
        </Link>

        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className={(state) => navClass({ isActive: state.isActive || onProductPage })}>
            Shop
          </NavLink>
          <NavLink to="/cart" className={navClass}>Cart</NavLink>
          <NavLink to="/checkout" className={navClass}>Checkout</NavLink>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                className="icon-btn__icon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {isDark ? <SunIcon /> : <MoonIcon />}
              </motion.span>
            </AnimatePresence>
          </button>

          <NavLink
            to="/cart"
            className={({ isActive }) => `icon-btn cart-btn${isActive ? ' is-active' : ''}`}
            aria-label={`Cart, ${totalItems} ${totalItems === 1 ? 'item' : 'items'}`}
          >
            <CartIcon />
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  key="badge"
                  className="badge"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  aria-hidden="true"
                >
                  {/* Re-keyed on every change so the number "bumps" when items are added. */}
                  <motion.span
                    key={totalItems}
                    className="badge__count"
                    initial={{ scale: 1.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  >
                    {totalItems > 99 ? '99+' : totalItems}
                  </motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        </div>
      </div>
    </header>
  );
}
