import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faLock } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../context/CartContext';
import { getProductById } from '../data/products';

type Step = 1 | 2 | 3;

interface ShippingForm {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

interface PaymentForm {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

function generateOrderNumber() {
  return `VLT-${Math.floor(100000 + Math.random() * 900000)}`;
}

export default function Checkout() {
  const { lines, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [shipping, setShipping] = useState<ShippingForm>({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [payment, setPayment] = useState<PaymentForm>({ cardName: '', cardNumber: '', expiry: '', cvc: '' });
  const [placing, setPlacing] = useState(false);

  const shippingCost = subtotal >= 150 || subtotal === 0 ? 0 : 12;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shippingCost + tax;

  if (lines.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const shippingValid =
    shipping.fullName.trim() &&
    shipping.email.trim().includes('@') &&
    shipping.address.trim() &&
    shipping.city.trim() &&
    shipping.postalCode.trim() &&
    shipping.country.trim();

  const paymentValid =
    payment.cardName.trim() &&
    payment.cardNumber.replace(/\s/g, '').length >= 12 &&
    payment.expiry.trim() &&
    payment.cvc.trim().length >= 3;

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      const orderNumber = generateOrderNumber();
      clearCart();
      navigate('/order-confirmation', { state: { orderNumber, total, name: shipping.fullName } });
    }, 900);
  };

  const steps = [
    { n: 1, label: 'Shipping' },
    { n: 2, label: 'Payment' },
    { n: 3, label: 'Review' },
  ];

  return (
    <section className="section-tight">
      <div className="container-v" style={{ maxWidth: 960 }}>
        <span className="eyebrow mb-2 d-inline-flex">Checkout</span>
        <h1 className="font-display mb-4" style={{ fontSize: '2rem' }}>Complete your order</h1>

        <div className="stepper-vault mb-5">
          {steps.map((s, i) => (
            <div key={s.n} className="d-flex align-items-center flex-grow-1">
              <div className={`stepper-step ${step === s.n ? 'active' : step > s.n ? 'complete' : ''}`}>
                <span className="stepper-num">{step > s.n ? <FontAwesomeIcon icon={faCheck} /> : s.n}</span>
                <span className="mono" style={{ fontSize: '0.8rem' }}>{s.label}</span>
              </div>
              {i < steps.length - 1 && <div className="stepper-line" />}
            </div>
          ))}
        </div>

        <div className="row g-5">
          <div className="col-lg-7">
            {step === 1 && (
              <div className="card-vault p-4">
                <h5 className="font-display mb-4" style={{ fontSize: '1.05rem' }}>Shipping information</h5>
                <div className="row g-3">
                  <div className="col-12">
                    <span className="form-label-vault">Full name</span>
                    <input className="form-control form-control-vault" value={shipping.fullName} onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <span className="form-label-vault">Email</span>
                    <input type="email" className="form-control form-control-vault" value={shipping.email} onChange={(e) => setShipping({ ...shipping, email: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <span className="form-label-vault">Street address</span>
                    <input className="form-control form-control-vault" value={shipping.address} onChange={(e) => setShipping({ ...shipping, address: e.target.value })} />
                  </div>
                  <div className="col-6">
                    <span className="form-label-vault">City</span>
                    <input className="form-control form-control-vault" value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} />
                  </div>
                  <div className="col-6">
                    <span className="form-label-vault">Postal code</span>
                    <input className="form-control form-control-vault" value={shipping.postalCode} onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <span className="form-label-vault">Country</span>
                    <input className="form-control form-control-vault" value={shipping.country} onChange={(e) => setShipping({ ...shipping, country: e.target.value })} />
                  </div>
                </div>
                <button className="btn-vault btn-vault-primary mt-4" disabled={!shippingValid} onClick={() => setStep(2)}>
                  Continue to payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="card-vault p-4">
                <h5 className="font-display mb-1" style={{ fontSize: '1.05rem' }}>Payment</h5>
                <p className="text-muted-v small mb-4">
                  <FontAwesomeIcon icon={faLock} className="me-1" /> This is a frontend demo — no real payment is processed.
                </p>
                <div className="row g-3">
                  <div className="col-12">
                    <span className="form-label-vault">Name on card</span>
                    <input className="form-control form-control-vault" value={payment.cardName} onChange={(e) => setPayment({ ...payment, cardName: e.target.value })} />
                  </div>
                  <div className="col-12">
                    <span className="form-label-vault">Card number</span>
                    <input className="form-control form-control-vault" placeholder="4242 4242 4242 4242" value={payment.cardNumber} onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })} />
                  </div>
                  <div className="col-6">
                    <span className="form-label-vault">Expiry</span>
                    <input className="form-control form-control-vault" placeholder="MM/YY" value={payment.expiry} onChange={(e) => setPayment({ ...payment, expiry: e.target.value })} />
                  </div>
                  <div className="col-6">
                    <span className="form-label-vault">CVC</span>
                    <input className="form-control form-control-vault" placeholder="123" value={payment.cvc} onChange={(e) => setPayment({ ...payment, cvc: e.target.value })} />
                  </div>
                </div>
                <div className="d-flex gap-3 mt-4">
                  <button className="btn-vault btn-vault-outline" onClick={() => setStep(1)}>Back</button>
                  <button className="btn-vault btn-vault-primary" disabled={!paymentValid} onClick={() => setStep(3)}>
                    Review order
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="card-vault p-4">
                <h5 className="font-display mb-4" style={{ fontSize: '1.05rem' }}>Review &amp; place order</h5>
                <div className="mb-3">
                  <div className="footer-heading">Shipping to</div>
                  <p className="text-muted-v mb-0 small">
                    {shipping.fullName}<br />
                    {shipping.address}, {shipping.city} {shipping.postalCode}<br />
                    {shipping.country} · {shipping.email}
                  </p>
                </div>
                <div className="mb-4">
                  <div className="footer-heading">Payment</div>
                  <p className="text-muted-v mb-0 small">
                    Card ending in {payment.cardNumber.replace(/\s/g, '').slice(-4) || '••••'}
                  </p>
                </div>
                <div className="d-flex gap-3">
                  <button className="btn-vault btn-vault-outline" onClick={() => setStep(2)} disabled={placing}>Back</button>
                  <button className="btn-vault btn-vault-primary" onClick={placeOrder} disabled={placing}>
                    {placing ? 'Placing order…' : `Place order · $${total}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="col-lg-5">
            <div className="card-vault p-4">
              <h5 className="font-display mb-3" style={{ fontSize: '1rem' }}>Order summary</h5>
              <div className="d-flex flex-column gap-2 mb-3">
                {lines.map((line) => {
                  const product = getProductById(line.productId);
                  if (!product) return null;
                  return (
                    <div key={`${line.productId}-${line.size}`} className="d-flex justify-content-between text-muted-v small">
                      <span>{product.name} ({line.size}) × {line.qty}</span>
                      <span className="mono">${product.price * line.qty}</span>
                    </div>
                  );
                })}
              </div>
              <hr className="divider-v mb-3" />
              <div className="d-flex justify-content-between text-muted-v small mb-2">
                <span>Subtotal</span><span className="mono">${subtotal}</span>
              </div>
              <div className="d-flex justify-content-between text-muted-v small mb-2">
                <span>Shipping</span><span className="mono">{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span>
              </div>
              <div className="d-flex justify-content-between text-muted-v small mb-3">
                <span>Tax</span><span className="mono">${tax}</span>
              </div>
              <hr className="divider-v mb-3" />
              <div className="d-flex justify-content-between">
                <span className="fw-semibold">Total</span>
                <span className="fw-bold mono fs-5">${total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
