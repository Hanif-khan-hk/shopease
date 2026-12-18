import { Link } from 'react-router-dom';
import productsData from '../data/products.json';
import { discountPercent, formatPrice } from '../utils/format';
import { sized } from '../utils/image';

const OFFER_PRODUCT_ID = 2;

/** Split promo band: photograph on one side, offer copy on the other. */
export default function OfferBanner() {
  const product = productsData.find((p) => p.id === OFFER_PRODUCT_ID);
  const off = discountPercent(product);
  const url = `/product/${product.id}`;

  return (
    <section className="section container" aria-labelledby="offer-title">
      <div className="promo">
        <Link to={url} className="promo__media" tabIndex={-1} aria-hidden="true">
          <img
            className="promo__img"
            src={sized(product.image, 1000, 800)}
            srcSet={`${sized(product.image, 700, 560)} 700w, ${sized(product.image, 1000, 800)} 1000w, ${sized(product.image, 1400, 1120)} 1400w`}
            sizes="(max-width: 899px) 100vw, 50vw"
            alt=""
            loading="lazy"
          />
        </Link>
        <div className="promo__content">
          <p className="promo__label">Limited offer</p>
          <h2 id="offer-title" className="promo__title">Studio sound, for less.</h2>
          <p className="promo__text">
            {product.title}: adaptive noise cancelling and Hi-Res wireless audio, tuned for long listening.
          </p>
          <p className="promo__price">
            <strong>{formatPrice(product.price)}</strong>
            <s>{formatPrice(product.oldPrice)}</s>
            <span>{off}% off</span>
          </p>
          <Link to={url} className="btn btn--primary btn--lg">Shop the offer</Link>
        </div>
      </div>
    </section>
  );
}
