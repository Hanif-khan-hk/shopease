import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { BagIcon, CartIcon, MoonIcon, SearchIcon, SunIcon } from './Icons';

const navClass = ({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`;

export default function Navbar() {
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const isDark = theme === 'dark';
  // Product pages belong to the shop, so keep "Shop" marked as current there too.
  const onProductPage = useLocation().pathname.startsWith('/product/');

  const submitSearch = (e) => {
    e.preventDefault();
    // Home reads ?q= into its filter state, then scrolls to the product grid.
    navigate(`/?q=${encodeURIComponent(query.trim())}`);
    setQuery('');
  };

  return (
    <>
      <p className="announcement">Free delivery on every order. 30-day returns.</p>
      <header className="navbar">
        <div className="container navbar__inner">
          <Link to="/" className="brand" aria-label="ShopEase home">
            <span className="brand__mark"><BagIcon size={15} /></span>
            <span className="brand__name">ShopEase</span>
          </Link>

          <nav className="nav" aria-label="Main">
            <NavLink to="/" end className={(s) => navClass({ isActive: s.isActive || onProductPage })}>
              Shop
            </NavLink>
            <NavLink to="/cart" className={navClass}>Cart</NavLink>
            <NavLink to="/checkout" className={navClass}>Checkout</NavLink>
          </nav>

          <div className="navbar__end">
            <form className="nav-search" role="search" onSubmit={submitSearch}>
              <button type="submit" className="nav-search__btn" aria-label="Search">
                <SearchIcon size={18} />
              </button>
              <input
                type="search"
                className="nav-search__input"
                placeholder="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search all products"
              />
            </form>

            <div className="navbar__actions">
              <button
                type="button"
                className="icon-btn"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Light mode' : 'Dark mode'}
              >
                <span className="icon-btn__icon">{isDark ? <SunIcon /> : <MoonIcon />}</span>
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
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.18 }}
                      aria-hidden="true"
                    >
                      {totalItems > 99 ? '99+' : totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </NavLink>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
