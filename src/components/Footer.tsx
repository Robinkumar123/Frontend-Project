import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faXTwitter, faTiktok, faDiscord } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer-vault">
      <div className="container-v">
        <div className="row g-4">
          <div className="col-6 col-lg-3">
            <div className="brand-mark mb-3">
              <span className="dot" />
              Vault
            </div>
            <p className="text-muted-v small mb-3" style={{ maxWidth: 240 }}>
              Members-only drops for sneakers, apparel and accessories. Limited runs, no restocks.
            </p>
            <div className="d-flex gap-2">
              <a href="#" className="social-icon" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} /></a>
              <a href="#" className="social-icon" aria-label="X"><FontAwesomeIcon icon={faXTwitter} /></a>
              <a href="#" className="social-icon" aria-label="TikTok"><FontAwesomeIcon icon={faTiktok} /></a>
              <a href="#" className="social-icon" aria-label="Discord"><FontAwesomeIcon icon={faDiscord} /></a>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="footer-heading">Shop</div>
            <Link to="/shop?category=sneakers" className="footer-link">Sneakers</Link>
            <Link to="/shop?category=apparel" className="footer-link">Apparel</Link>
            <Link to="/shop?category=accessories" className="footer-link">Accessories</Link>
            <Link to="/shop" className="footer-link">All drops</Link>
          </div>
          <div className="col-6 col-lg-3">
            <div className="footer-heading">Account</div>
            <Link to="/login" className="footer-link">Login</Link>
            <Link to="/register" className="footer-link">Create account</Link>
            <Link to="/wishlist" className="footer-link">Wishlist</Link>
            <Link to="/cart" className="footer-link">Cart</Link>
          </div>
          <div className="col-6 col-lg-3">
            <div className="footer-heading">Join the waitlist</div>
            <p className="text-muted-v small mb-2">First access to flash drops.</p>
            <form onSubmit={(e) => e.preventDefault()} className="d-flex gap-2">
              <input type="email" required placeholder="you@email.com" className="form-control form-control-vault" />
              <button className="btn-vault btn-vault-primary" type="submit">Join</button>
            </form>
          </div>
        </div>
        <hr className="divider-v my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <span className="text-muted-v mono" style={{ fontSize: '0.75rem' }}>© 2026 VAULT82. All rights reserved.</span>
          <span className="text-muted-v mono" style={{ fontSize: '0.75rem' }}>Frontend demo — no real payments are processed.</span>
        </div>
      </div>
    </footer>
  );
}
