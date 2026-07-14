import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faEye, faTruck, faShieldHalved, faRotateLeft, faBoltLightning } from '@fortawesome/free-solid-svg-icons';
import { getProductById, products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useLiveStock } from '../hooks/useLiveStock';
import { useLiveViewers } from '../hooks/useLiveViewers';
import { useCountdown } from '../hooks/useCountdown';
import VaultDial from '../components/VaultDial';
import RatingStars from '../components/RatingStars';
import ProductCard from '../components/ProductCard';
import NotFound from './NotFound';

type Tab = 'description' | 'details' | 'shipping';

export default function ProductDetail() {
  const { id } = useParams();
  const product = id ? getProductById(id) : undefined;
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isSaved, toggle } = useWishlist();
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('description');
  const [justAdded, setJustAdded] = useState(false);

  const { stock, totalRemaining, totalInitial } = useLiveStock(product?.stock ?? {}, true);
  const viewers = useLiveViewers(24, 260, product?.id ?? 'none');
  const countdown = useCountdown(product?.dropEndsAt);

  if (!product) return <NotFound />;

  const stockRatio = totalInitial > 0 ? totalRemaining / totalInitial : 0;
  const gaugeColor = totalRemaining === 0 ? 'var(--text-dim)' : stockRatio <= 0.25 ? 'var(--warning)' : 'var(--success)';
  const selectedStock = selectedSize ? stock[selectedSize] ?? 0 : null;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(product.id, selectedSize, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  // Urgency ring: fills up as the remaining window shrinks, normalized against
  // a 48h cap so both short flash-drops and multi-day drops render sensibly.
  const URGENCY_CAP_SECONDS = 48 * 60 * 60;
  const dropProgress =
    product.isDrop && product.dropEndsAt
      ? 1 - Math.min(1, countdown.totalSeconds / URGENCY_CAP_SECONDS)
      : 0;

  return (
    <section className="section-tight">
      <div className="container-v">
        <nav className="mb-4">
          <Link to="/shop" className="text-muted-v mono" style={{ fontSize: '0.8rem' }}>
            ← Back to shop
          </Link>
        </nav>

        <div className="row g-5">
          {/* Gallery */}
          <div className="col-lg-6">
            <div className="card-vault-media mb-3" style={{ borderRadius: 'var(--radius-md)', border: '1px solid var(--line)' }}>
              <img src={product.images[activeImage]} alt={product.name} />
            </div>
            <div className="d-flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className="p-0 border-0"
                  style={{
                    width: 72,
                    height: 88,
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    border: i === activeImage ? '2px solid var(--accent)' : '1px solid var(--line)',
                  }}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="col-lg-6">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <div className="text-muted-v mono mb-1" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {product.brand}
                </div>
                <h1 className="font-display mb-1" style={{ fontSize: '1.9rem' }}>{product.name}</h1>
                <p className="text-muted-v mb-2">{product.colorway}</p>
                <RatingStars rating={product.rating} count={product.reviewCount} />
              </div>
              <button
                className={`wishlist-toggle position-relative`}
                style={{ position: 'static' }}
                onClick={() => toggle(product.id)}
                aria-label={isSaved(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={isSaved(product.id)}
              >
                <FontAwesomeIcon icon={faHeart} color={isSaved(product.id) ? 'var(--accent)' : undefined} />
              </button>
            </div>

            <div className="d-flex align-items-baseline gap-3 my-3">
              <span className="font-display" style={{ fontSize: '1.7rem' }}>${product.price}</span>
              {product.originalPrice && <span className="price-strike mono fs-5">${product.originalPrice}</span>}
            </div>

            <div className="d-flex flex-wrap gap-2 mb-4">
              <span className="live-badge">
                <FontAwesomeIcon icon={faEye} /> {viewers} viewing now
              </span>
              {totalRemaining > 0 && totalRemaining <= 10 && (
                <span className="badge-vault badge-warning-v">Only {totalRemaining} left</span>
              )}
              {totalRemaining === 0 && <span className="badge-vault badge-danger-v">Sold out</span>}
            </div>

            {product.isDrop && product.dropEndsAt && !countdown.expired && (
              <div className="card-vault p-3 mb-4 d-flex align-items-center gap-3 flex-row">
                <VaultDial
                  progress={Math.max(0, Math.min(1, dropProgress))}
                  size={70}
                  primaryText={
                    countdown.days > 0
                      ? `${countdown.days}d ${countdown.hours}h`
                      : countdown.hours > 0
                      ? `${countdown.hours}h ${countdown.minutes}m`
                      : `${countdown.minutes}m ${countdown.seconds}s`
                  }
                  secondaryText="REMAINING"
                  variant="warning"
                />
                <div>
                  <div className="fw-semibold d-flex align-items-center gap-2">
                    <FontAwesomeIcon icon={faBoltLightning} style={{ color: 'var(--accent)' }} /> Flash drop window
                  </div>
                  <p className="text-muted-v small mb-0">Closes automatically when the dial reaches zero.</p>
                </div>
              </div>
            )}

            {/* Stock gauge */}
            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <span className="form-label-vault mb-0">Vault inventory</span>
                <span className="mono text-muted-v" style={{ fontSize: '0.75rem' }}>
                  {totalRemaining} / {totalInitial} remaining
                </span>
              </div>
              <div className="stock-gauge-track">
                <div className="stock-gauge-fill" style={{ width: `${Math.round(stockRatio * 100)}%`, background: gaugeColor }} />
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-4">
              <div className="d-flex justify-content-between mb-2">
                <span className="form-label-vault mb-0">Select size</span>
                {selectedSize && selectedStock !== null && selectedStock <= 3 && selectedStock > 0 && (
                  <span className="mono text-warning" style={{ fontSize: '0.72rem', color: 'var(--warning)' }}>
                    Only {selectedStock} left in {selectedSize}
                  </span>
                )}
              </div>
              <div className="d-grid" style={{ gridTemplateColumns: `repeat(${Math.min(product.sizes.length, 6)}, 1fr)`, gap: '0.5rem' }}>
                {product.sizes.map((size) => {
                  const available = (stock[size] ?? 0) > 0;
                  return (
                    <button
                      key={size}
                      className={`size-chip${selectedSize === size ? ' selected' : ''}`}
                      disabled={!available}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="d-flex gap-3 mb-4">
              <button
                className="btn-vault btn-vault-primary flex-grow-1"
                disabled={!selectedSize || totalRemaining === 0}
                onClick={handleAddToCart}
              >
                {justAdded ? 'Added ✓' : totalRemaining === 0 ? 'Sold out' : selectedSize ? 'Add to cart' : 'Select a size'}
              </button>
              <button className="btn-vault btn-vault-outline" onClick={() => navigate('/cart')}>
                View cart
              </button>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-4 text-center">
                <FontAwesomeIcon icon={faTruck} style={{ color: 'var(--blueprint)' }} className="mb-2" />
                <div className="text-muted-v" style={{ fontSize: '0.72rem' }}>Ships in 2–4 days</div>
              </div>
              <div className="col-4 text-center">
                <FontAwesomeIcon icon={faRotateLeft} style={{ color: 'var(--blueprint)' }} className="mb-2" />
                <div className="text-muted-v" style={{ fontSize: '0.72rem' }}>14-day returns</div>
              </div>
              <div className="col-4 text-center">
                <FontAwesomeIcon icon={faShieldHalved} style={{ color: 'var(--blueprint)' }} className="mb-2" />
                <div className="text-muted-v" style={{ fontSize: '0.72rem' }}>Authenticity checked</div>
              </div>
            </div>

            {/* Tabs */}
            <div>
              <div className="d-flex gap-4 border-bottom" style={{ borderColor: 'var(--line)' }}>
                {(['description', 'details', 'shipping'] as Tab[]).map((t) => (
                  <button
                    key={t}
                    className="btn-vault-ghost btn-vault px-0 pb-2"
                    style={{
                      borderRadius: 0,
                      borderBottom: tab === t ? '2px solid var(--accent)' : '2px solid transparent',
                      color: tab === t ? 'var(--text)' : 'var(--text-muted)',
                    }}
                    onClick={() => setTab(t)}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
              <div className="pt-3">
                {tab === 'description' && <p className="text-muted-v mb-0">{product.description}</p>}
                {tab === 'details' && (
                  <ul className="text-muted-v mb-0 ps-3">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}
                {tab === 'shipping' && (
                  <p className="text-muted-v mb-0">
                    Standard shipping takes 2–4 business days. Express options are available at checkout. Returns are
                    accepted within 14 days of delivery for unworn items in original packaging.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-5 pt-4">
            <h3 className="font-display mb-4" style={{ fontSize: '1.4rem' }}>You might also like</h3>
            <div className="row g-4">
              {related.map((p) => (
                <div className="col-6 col-md-3" key={p.id}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
