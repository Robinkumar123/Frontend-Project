import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { useWishlist } from '../context/WishlistContext';
import { getProductById } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { ids } = useWishlist();
  const items = ids.map((id) => getProductById(id)).filter(Boolean) as NonNullable<ReturnType<typeof getProductById>>[];

  if (items.length === 0) {
    return (
      <section className="section">
        <div className="container-v">
          <div className="empty-state">
            <div className="empty-icon"><FontAwesomeIcon icon={faHeart} /></div>
            <h4 className="font-display mb-2" style={{ fontSize: '1.3rem' }}>Your wishlist is empty</h4>
            <p className="text-muted-v mb-4">Tap the heart on any product to save it here.</p>
            <Link to="/shop" className="btn-vault btn-vault-primary">Browse the vault</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-tight">
      <div className="container-v">
        <span className="eyebrow mb-2 d-inline-flex">Saved</span>
        <h1 className="font-display mb-4" style={{ fontSize: '2rem' }}>Wishlist</h1>
        <div className="row g-4">
          {items.map((p) => (
            <div className="col-6 col-md-4 col-lg-3" key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
