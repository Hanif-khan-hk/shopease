import { Link } from 'react-router-dom';
import { CATEGORIES } from '../hooks/useProducts';
import { capitalize } from '../utils/format';
import { BagIcon, ReturnIcon, ShieldIcon, SupportIcon, TruckIcon } from './Icons';

const SERVICES = [
  { Icon: TruckIcon, title: 'Free delivery', text: 'On every order, with no minimum spend.' },
  { Icon: ReturnIcon, title: '30-day returns', text: 'Changed your mind? Send it back.' },
  { Icon: ShieldIcon, title: 'Secure checkout', text: 'Your details are always protected.' },
  { Icon: SupportIcon, title: 'Help, 7 days a week', text: 'Real people, ready to answer.' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <ul className="services">
          {SERVICES.map(({ Icon, title, text }) => (
            <li key={title} className="service">
              <Icon size={20} />
              <div>
                <p className="service__title">{title}</p>
                <p className="service__text">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="brand" aria-label="ShopEase home">
              <span className="brand__mark"><BagIcon size={15} /></span>
              <span>ShopEase</span>
            </Link>
            <p className="footer__about">Audio, wearables and desk essentials, chosen for everyday use.</p>
          </div>

          <nav aria-labelledby="footer-shop">
            <p id="footer-shop" className="footer__heading">Shop</p>
            <ul className="footer__links">
              <li><Link to="/">All products</Link></li>
              {CATEGORIES.map((c) => (
                <li key={c}><Link to={`/?category=${c}`}>{capitalize(c)}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-order">
            <p id="footer-order" className="footer__heading">Your order</p>
            <ul className="footer__links">
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/checkout">Checkout</Link></li>
            </ul>
          </nav>
        </div>

        <div className="footer__legal">
          <p>© {new Date().getFullYear()} ShopEase</p>
          <p>A demo store built with React. No real payments are taken.</p>
        </div>
      </div>
    </footer>
  );
}
