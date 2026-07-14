import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoePrints, faShirt, faGem, faArrowRight, faBoltLightning, faUsers, faLock } from '@fortawesome/free-solid-svg-icons';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import VaultDial from '../components/VaultDial';
import { useCountdown } from '../hooks/useCountdown';
import { useLiveViewers } from '../hooks/useLiveViewers';

const nextDrop = products.find((p) => p.id === 'vlt-010')!;
const featured = products.filter((p) => p.isDrop);

function HeroDial() {
  const countdown = useCountdown(nextDrop.dropEndsAt);
  const totalWindow = 15 * 60; // seconds, matches the 15-min flash drop
  const progress = 1 - countdown.totalSeconds / totalWindow;
  const readout = countdown.expired
    ? 'LIVE'
    : countdown.minutes > 0
    ? `${countdown.minutes}:${String(countdown.seconds).padStart(2, '0')}`
    : `0:${String(countdown.seconds).padStart(2, '0')}`;

  return <VaultDial progress={Math.max(0, Math.min(1, progress))} primaryText={readout} secondaryText="MIN : SEC" size={150} />;
}

export default function Home() {
  const viewers = useLiveViewers(340, 980, 'home-hero');

  return (
    <>
      {/* Ticker */}
      <div className="ticker-vault">
        <div className="ticker-track">
          {[0, 1].map((rep) => (
            <span key={rep} className="d-inline-flex">
              <span className="ticker-item"><span className="pulse-dot" /> 38 pairs sold in the last hour</span>
              <span className="ticker-item"><span className="pulse-dot" /> Blueprint Pack drops in 15 minutes — 150 pairs only</span>
              <span className="ticker-item"><span className="pulse-dot" /> Free shipping on orders over $150</span>
              <span className="ticker-item"><span className="pulse-dot" /> {viewers.toLocaleString()} people shopping right now</span>
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="hero-vault">
        <div className="container-v">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="eyebrow mb-3 d-inline-flex">Flash Drop · Members Only</span>
              <h1 className="hero-title font-display mb-4">
                The drop <span className="accent-word">doesn't</span> wait.
              </h1>
              <p className="text-muted-v mb-4" style={{ maxWidth: 480, fontSize: '1.05rem' }}>
                Vault releases limited-run sneakers, apparel and accessories in timed windows. When the dial
                closes, the run is gone for good — no restocks, no back-order.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/shop" className="btn-vault btn-vault-primary">
                  Shop the vault <FontAwesomeIcon icon={faArrowRight} />
                </Link>
                <Link to={`/product/${nextDrop.id}`} className="btn-vault btn-vault-outline">
                  View next drop
                </Link>
              </div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <span className="live-badge">
                  <span className="dot" /> {viewers.toLocaleString()} shopping now
                </span>
                <span className="live-badge">
                  <FontAwesomeIcon icon={faLock} style={{ color: 'var(--blueprint)' }} /> Only 150 pairs, ever
                </span>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card-vault p-4 p-lg-5 text-center">
                <span className="eyebrow mb-3 d-inline-flex justify-content-center">Next Flash Drop</span>
                <h3 className="font-display mb-1" style={{ fontSize: '1.3rem' }}>{nextDrop.name}</h3>
                <p className="text-muted-v mono mb-4" style={{ fontSize: '0.8rem' }}>{nextDrop.colorway}</p>
                <div className="d-flex justify-content-center mb-4">
                  <HeroDial />
                </div>
                <Link to={`/product/${nextDrop.id}`} className="btn-vault btn-vault-primary w-100">
                  <FontAwesomeIcon icon={faBoltLightning} /> Get ready
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <section className="section-tight">
        <div className="container-v">
          <div className="row g-3">
            <div className="col-md-4">
              <Link to="/shop?category=sneakers" className="category-tile">
                <div className="cat-icon"><FontAwesomeIcon icon={faShoePrints} /></div>
                <h5 className="font-display mb-1" style={{ fontSize: '1.1rem' }}>Sneakers</h5>
                <p className="text-muted-v small mb-0">Limited runs from Aerowave &amp; Ferro Supply Co.</p>
              </Link>
            </div>
            <div className="col-md-4">
              <Link to="/shop?category=apparel" className="category-tile">
                <div className="cat-icon"><FontAwesomeIcon icon={faShirt} /></div>
                <h5 className="font-display mb-1" style={{ fontSize: '1.1rem' }}>Apparel</h5>
                <p className="text-muted-v small mb-0">Heavyweight fleece, cargos and coach jackets.</p>
              </Link>
            </div>
            <div className="col-md-4">
              <Link to="/shop?category=accessories" className="category-tile">
                <div className="cat-icon"><FontAwesomeIcon icon={faGem} /></div>
                <h5 className="font-display mb-1" style={{ fontSize: '1.1rem' }}>Accessories</h5>
                <p className="text-muted-v small mb-0">Caps, bags and leather goods finished in-house.</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured drops */}
      <section className="section bg-elevated-v">
        <div className="container-v">
          <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-2">
            <div>
              <span className="eyebrow mb-2 d-inline-flex">Live now</span>
              <h2 className="font-display" style={{ fontSize: '2rem' }}>Active Drops</h2>
            </div>
            <Link to="/shop" className="btn-vault btn-vault-outline">
              View all <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
          <div className="row g-4">
            {featured.map((p) => (
              <div className="col-6 col-md-4 col-lg-3" key={p.id}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="container-v">
          <span className="eyebrow mb-2 d-inline-flex">The process</span>
          <h2 className="font-display mb-5" style={{ fontSize: '2rem' }}>How a drop works</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="process-step">
                <span className="step-num">01</span>
                <h5 className="fw-semibold mb-2">Watch the dial</h5>
                <p className="text-muted-v small mb-0">
                  Every upcoming drop shows a live countdown. Set a reminder before the window opens.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="process-step">
                <span className="step-num">02</span>
                <h5 className="fw-semibold mb-2">Lock your size</h5>
                <p className="text-muted-v small mb-0">
                  Stock is limited and visible in real time — sizes disappear the moment they're gone.
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="process-step">
                <span className="step-num">03</span>
                <h5 className="fw-semibold mb-2">Checkout fast</h5>
                <p className="text-muted-v small mb-0">
                  A streamlined three-step checkout means less time between "add to cart" and "confirmed."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stat strip */}
      <section className="section-tight bg-elevated-v">
        <div className="container-v">
          <div className="row g-4 text-center">
            <div className="col-6 col-md-3">
              <div className="font-display" style={{ fontSize: '2rem', color: 'var(--accent)' }}>150</div>
              <div className="text-muted-v mono small">pairs per flash drop</div>
            </div>
            <div className="col-6 col-md-3">
              <div className="font-display" style={{ fontSize: '2rem' }}>
                <FontAwesomeIcon icon={faUsers} style={{ fontSize: '1.4rem' }} /> {viewers}
              </div>
              <div className="text-muted-v mono small">shopping right now</div>
            </div>
            <div className="col-6 col-md-3">
              <div className="font-display" style={{ fontSize: '2rem' }}>12 min</div>
              <div className="text-muted-v mono small">avg. sell-out time</div>
            </div>
            <div className="col-6 col-md-3">
              <div className="font-display" style={{ fontSize: '2rem' }}>0</div>
              <div className="text-muted-v mono small">restocks, ever</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
