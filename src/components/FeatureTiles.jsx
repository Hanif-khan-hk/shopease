import { Link } from 'react-router-dom';
import productsData from '../data/products.json';
import { sized } from '../utils/image';
import SectionHeading from './SectionHeading';

const TILES = [
  { id: 18, label: 'Bestseller', text: 'Point, shoot and hold the print in seconds.', focus: 'bottom' },
  { id: 15, label: 'Just in', text: 'Hot-swappable switches, PBT keycaps, cream finish.' },
];

/** Two large editorial tiles, each leading to a featured product. */
export default function FeatureTiles() {
  return (
    <section className="section container" aria-labelledby="featured-title">
      <SectionHeading title="Featured" id="featured-title" />
      <div className="features-grid">
        {TILES.map(({ id, label, text, focus }) => {
          const p = productsData.find((x) => x.id === id);
          return (
            <Link key={id} to={`/product/${id}`} className="feature-tile">
              <span className="feature-tile__media">
                <img
                  className="feature-tile__img"
                  src={sized(p.image, 1200, 600, 'crop', focus)}
                  srcSet={`${sized(p.image, 800, 400, 'crop', focus)} 800w, ${sized(p.image, 1200, 600, 'crop', focus)} 1200w, ${sized(p.image, 1600, 800, 'crop', focus)} 1600w`}
                  sizes="(max-width: 899px) 100vw, 50vw"
                  alt=""
                  loading="lazy"
                />
              </span>
              <span className="feature-tile__body">
                <span className="feature-tile__label">{label}</span>
                <span className="feature-tile__title">{p.title}</span>
                <span className="feature-tile__text">{text}</span>
                <span className="feature-tile__link text-link">Shop</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
