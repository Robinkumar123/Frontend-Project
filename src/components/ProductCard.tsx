import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faBolt } from '@fortawesome/free-solid-svg-icons';
import type { Product } from '../types';
import { useWishlist } from '../context/WishlistContext';
import { useLiveStock } from '../hooks/useLiveStock';
import RatingStars from './RatingStars';

export default function ProductCard({ product }: { product: Product }) {
  const { isSaved, toggle } = useWishlist();
  const { totalRemaining, totalInitial } = useLiveStock(product.stock, true);
  const saved = isSaved(product.id);
  const stockRatio = totalInitial > 0 ? totalRemaining / totalInitial : 1;
  const isLow = totalRemaining > 0 && stockRatio <= 0.25;
  const isOut = totalRemaining === 0;

  return (
    <div className="card-vault">
      <div className="card-vault-media">
        <Link to={`/product/${product.id}`}>
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </Link>
        {product.tag && !isOut && <span className="tag-pill">{product.tag}</span>}
        {isOut && <span className="tag-pill tag-low">Sold Out</span>}
        {!isOut && isLow && !product.tag && <span className="tag-pill tag-low">Low Stock</span>}
        <button
          className={`wishlist-toggle${saved ? ' active' : ''}`}
          onClick={() => toggle(product.id)}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={saved}
        >
          <FontAwesomeIcon icon={faHeart} />
        </button>
      </div>
      <div className="stock-strip">
        <div
          className="stock-strip-fill"
          style={{
            width: `${Math.round(stockRatio * 100)}%`,
            background: isOut ? 'var(--text-dim)' : isLow ? 'var(--warning)' : 'var(--success)',
          }}
        />
      </div>
      <div className="p-3">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <div>
            <div className="text-muted-v mono" style={{ fontSize: '0.68rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              {product.brand}
            </div>
            <Link to={`/product/${product.id}`} className="d-block fw-semibold" style={{ color: 'var(--text)' }}>
              {product.name}
            </Link>
          </div>
        </div>
        <RatingStars rating={product.rating} count={product.reviewCount} />
        <div className="d-flex align-items-baseline gap-2 mt-2">
          <span className="fw-bold mono">${product.price}</span>
          {product.originalPrice && <span className="price-strike mono">${product.originalPrice}</span>}
        </div>
        {product.isDrop && (
          <div className="mt-2">
            <span className="live-badge">
              <FontAwesomeIcon icon={faBolt} style={{ color: 'var(--accent)' }} />
              Drop live
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
