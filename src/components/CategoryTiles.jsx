import productsData from '../data/products.json';
import { capitalize, pluralize } from '../utils/format';
import { sized } from '../utils/image';
import SectionHeading from './SectionHeading';

// The photo that represents each category: chosen for clean, light backgrounds.
const COVER_PRODUCT = { audio: 3, wearables: 12, accessories: 16, gadgets: 18 };
const coverFor = (cat) => productsData.find((p) => p.id === COVER_PRODUCT[cat])?.image ?? productsData.find((p) => p.category === cat)?.image;

/** Photo-led category cards. Selecting one filters the product grid (and toggles off when selected again). */
export default function CategoryTiles({ categories, counts, selected, onSelect }) {
  return (
    <section className="section container" aria-labelledby="categories-title">
      <SectionHeading title="Shop by category" id="categories-title" />
      <div className="categories">
        {categories.map((cat) => {
          const active = selected.length === 1 && selected[0] === cat;
          const image = coverFor(cat);
          return (
            <button
              key={cat}
              type="button"
              className={`category${active ? ' is-active' : ''}`}
              aria-pressed={active}
              onClick={() => onSelect(active ? null : cat)}
            >
              <span className="category__media">
                <img
                  className="category__img"
                  src={sized(image, 600, 450)}
                  srcSet={`${sized(image, 400, 300)} 400w, ${sized(image, 800, 600)} 800w`}
                  sizes="(max-width: 899px) 50vw, 25vw"
                  alt=""
                  loading="lazy"
                />
              </span>
              <span className="category__meta">
                <span className="category__name">{capitalize(cat)}</span>
                <span className="category__count">{pluralize(counts[cat] ?? 0, 'product')}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
