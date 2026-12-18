import { Link } from 'react-router-dom';
import productsData from '../data/products.json';
import { sized } from '../utils/image';
import { formatPrice } from '../utils/format';

const HERO_PRODUCT_ID = 4;

/**
 * Campaign hero: a black band that the (black-background) product photo melts into,
 * so the whole product is visible at every screen size instead of being cropped.
 */
export default function Hero({ onBrowse }) {
  const product = productsData.find((p) => p.id === HERO_PRODUCT_ID);
  const url = `/product/${product.id}`;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__kicker">New · {product.title}</p>
          <h1 id="hero-title" className="hero__title">Quiet, on demand.</h1>
          <p className="hero__text">
            Hybrid noise cancelling, a transparency mode and a 40-hour battery. {formatPrice(product.price)}.
          </p>
          <div className="hero__actions">
            <Link to={url} className="btn btn--light btn--lg">Shop now</Link>
            <button type="button" className="btn btn--on-dark btn--lg" onClick={onBrowse}>
              Browse all products
            </button>
          </div>
        </div>

        <Link to={url} className="hero__media" tabIndex={-1} aria-hidden="true">
          <img
            className="hero__img"
            src={sized(product.image, 900, 1200)}
            srcSet={`${sized(product.image, 600, 800)} 600w, ${sized(product.image, 900, 1200)} 900w, ${sized(product.image, 1200, 1600)} 1200w`}
            sizes="(max-width: 899px) 100vw, 45vw"
            alt=""
            fetchpriority="high"
          />
        </Link>
      </div>
    </section>
  );
}
