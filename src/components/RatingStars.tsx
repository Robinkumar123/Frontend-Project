import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { faStar as faStarRegular } from '@fortawesome/free-regular-svg-icons';

export default function RatingStars({ rating, count }: { rating: number; count?: number }) {
  const full = Math.round(rating);
  return (
    <span className="rating-stars d-inline-flex align-items-center gap-1">
      <span>
        {Array.from({ length: 5 }, (_, i) => (
          <FontAwesomeIcon key={i} icon={i < full ? faStar : faStarRegular} className="me-1" />
        ))}
      </span>
      <span className="text-muted-v mono" style={{ fontSize: '0.72rem' }}>
        {rating.toFixed(1)}
        {typeof count === 'number' && ` (${count})`}
      </span>
    </span>
  );
}
