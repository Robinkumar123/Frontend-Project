import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faCartShopping, faTag } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';

export default function Cart() {
  const { lines, updateQty, removeFromCart, subtotal } = useCart();
  const navigate = useNavigate();
  const [promo, setPromo] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const shipping = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 12;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const tax = Math.round((subtotal - discount) * 0.08);
  const total = Math.max(0, subtotal - discount + shipping + tax);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promo.trim().toUpperCase() === 'VAULT10') setPromoApplied(true);
  };

  if (lines.length === 0) {
    return (
      <section className="section">
        <div className="container-v">
          <div className="empty-state">
            <div className="empty-icon"><FontAwesomeIcon icon={faCartShopping} /></div>
            <h4 className="font-display mb-2" style={{ fontSize: '1.3rem' }}>Your cart is empty</h4>
            <p className="text-muted-v mb-4">Nothing reserved yet — drops don't wait long.</p>
            <Link to="/shop" className="btn-vault btn-vault-primary">Browse the vault</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-tight">
      <div className="container-v">
        <span className="eyebrow mb-2 d-inline-flex">Your reservation</span>
        <h1 className="font-display mb-4" style={{ fontSize: '2rem' }}>Cart</h1>

        <div className="row g-5">
          <div className="col-lg-8">
            <div className="d-flex flex-column gap-3">
              {lines.map((line) => {
                const product = getProductById(line.productId);
                if (!product) return null;
                const lineTotal = product.price * line.qty;
                return (
                  <div key={`${line.productId}-${line.size}`} className="card-vault p-3 d-flex flex-row gap-3">
                    <Link to={`/product/${product.id}`} style={{ width: 90, height: 108, flexShrink: 0, borderRadius: 'var(--radius-sm)', overflow: 'hidden', display: 'block' }}>
                      <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Link>
                    <div className="flex-grow-1 d-flex flex-column flex-md-row justify-content-between gap-2">
                      <div>
                        <div className="text-muted-v mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase' }}>{product.brand}</div>
                        <Link to={`/product/${product.id}`} className="fw-semibold d-block" style={{ color: 'var(--text)' }}>{product.name}</Link>
                        <div className="text-muted-v small">Size {line.size}</div>
                      </div>
                      <div className="d-flex align-items-center gap-4">
                        <div className="qty-stepper">
                          <button onClick={() => updateQty(line.productId, line.size, line.qty - 1)} aria-label="Decrease quantity">−</button>
                          <span>{line.qty}</span>
                          <button onClick={() => updateQty(line.productId, line.size, line.qty + 1)} aria-label="Increase quantity">+</button>
                        </div>
                        <span className="mono fw-semibold" style={{ minWidth: 60, textAlign: 'right' }}>${lineTotal}</span>
                        <button
                          className="btn-vault-ghost btn-vault"
                          onClick={() => removeFromCart(line.productId, line.size)}
                          aria-label="Remove item"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card-vault p-4">
              <h5 className="font-display mb-4" style={{ fontSize: '1.1rem' }}>Order summary</h5>
              <div className="d-flex justify-content-between mb-2 text-muted-v small">
                <span>Subtotal</span>
                <span className="mono">${subtotal}</span>
              </div>
              {promoApplied && (
                <div className="d-flex justify-content-between mb-2 small" style={{ color: 'var(--success)' }}>
                  <span>Promo (VAULT10)</span>
                  <span className="mono">−${discount}</span>
                </div>
              )}
              <div className="d-flex justify-content-between mb-2 text-muted-v small">
                <span>Shipping</span>
                <span className="mono">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>
              <div className="d-flex justify-content-between mb-3 text-muted-v small">
                <span>Estimated tax</span>
                <span className="mono">${tax}</span>
              </div>
              <hr className="divider-v mb-3" />
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-semibold">Total</span>
                <span className="fw-bold mono fs-5">${total}</span>
              </div>

              <form onSubmit={applyPromo} className="mb-4">
                <span className="form-label-vault">Promo code</span>
                <div className="input-group">
                  <span className="input-group-text" style={{ background: 'var(--surface)', borderColor: 'var(--line-strong)' }}>
                    <FontAwesomeIcon icon={faTag} size="xs" color="var(--text-muted)" />
                  </span>
                  <input
                    className="form-control form-control-vault"
                    placeholder="VAULT10"
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    disabled={promoApplied}
                  />
                  <button className="btn-vault btn-vault-outline" type="submit" disabled={promoApplied}>
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>
                {!promoApplied && <div className="text-muted-v mt-1" style={{ fontSize: '0.72rem' }}>Try VAULT10 for 10% off.</div>}
              </form>

              <button className="btn-vault btn-vault-primary w-100" onClick={() => navigate('/checkout')}>
                Proceed to checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
