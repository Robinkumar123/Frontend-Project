import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faHeart, faMagnifyingGlass, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=sneakers', label: 'Sneakers' },
  { to: '/shop?category=apparel', label: 'Apparel' },
];

export default function Navbar() {
  const { totalItems } = useCart();
  const { ids } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
    setMenuOpen(false);
  };

  return (
    <nav className="navbar-vault py-3">
      <div className="container-v d-flex align-items-center gap-4">
        <NavLink to="/" className="brand-mark">
          <span className="dot" />
          VAULT
        </NavLink>

        <div className="d-none d-lg-flex align-items-center gap-1 flex-grow-1">
          {links.map((l) => (
            <NavLink key={l.label} to={l.to} className="nav-link-vault" end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <form onSubmit={submitSearch} className="d-none d-md-flex align-items-center flex-grow-1 mx-2" style={{ maxWidth: 320 }}>
          <div className="input-group">
            <span className="input-group-text bg-transparent border-secondary-subtle" style={{ background: 'var(--surface)', borderColor: 'var(--line-strong)' }}>
              <FontAwesomeIcon icon={faMagnifyingGlass} size="xs" color="var(--text-muted)" />
            </span>
            <input
              type="text"
              className="form-control form-control-vault"
              placeholder="Search the vault..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
          </div>
        </form>

        <div className="d-flex align-items-center gap-2 ms-auto ms-lg-0">
          <NavLink to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <FontAwesomeIcon icon={faHeart} />
            {ids.length > 0 && <span className="icon-badge">{ids.length}</span>}
          </NavLink>
          <NavLink to="/cart" className="icon-btn" aria-label="Cart">
            <FontAwesomeIcon icon={faCartShopping} />
            {totalItems > 0 && <span className="icon-badge">{totalItems}</span>}
          </NavLink>
          <button
            className="icon-btn d-lg-none"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="d-lg-none container-v pt-3 pb-1 d-flex flex-column gap-1">
          {links.map((l) => (
            <NavLink key={l.label} to={l.to} className="nav-link-vault" onClick={() => setMenuOpen(false)} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/login" className="nav-link-vault" onClick={() => setMenuOpen(false)}>
            Login
          </NavLink>
        </div>
      )}
    </nav>
  );
}
