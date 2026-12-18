import { useId } from 'react';
import { StarIcon } from './Icons';

export default function Rating({ value, reviews, size = 14 }) {
  const uid = useId().replace(/:/g, '');
  return (
    <div className="rating" aria-label={`Rated ${value} out of 5${reviews ? ` from ${reviews} reviews` : ''}`}>
      <span className="rating__stars">
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} id={`${uid}-${i}`} size={size} filled={Math.max(0, Math.min(1, value - i))} />
        ))}
      </span>
      <span className="rating__value">{value.toFixed(1)}</span>
      {reviews != null && <span className="rating__count">({reviews.toLocaleString()})</span>}
    </div>
  );
}
