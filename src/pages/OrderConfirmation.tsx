import { useEffect, useState } from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck, faBoxOpen, faTruckFast, faHouse } from '@fortawesome/free-solid-svg-icons';

interface LocationState {
  orderNumber: string;
  total: number;
  name: string;
}

const STAGES = [
  { key: 'confirmed', label: 'Order confirmed', icon: faCircleCheck },
  { key: 'processing', label: 'Processing', icon: faBoxOpen },
  { key: 'packed', label: 'Packed', icon: faBoxOpen },
  { key: 'shipped', label: 'Shipped', icon: faTruckFast },
];

export default function OrderConfirmation() {
  const location = useLocation();
  const state = location.state as LocationState | null;
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    if (stageIndex >= STAGES.length - 1) return;
    const timer = setTimeout(() => setStageIndex((i) => i + 1), 3800);
    return () => clearTimeout(timer);
  }, [stageIndex]);

  if (!state?.orderNumber) return <Navigate to="/" replace />;

  const deliveryDate = new Date(Date.now() + 1000 * 60 * 60 * 24 * 4).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <section className="section">
      <div className="container-v" style={{ maxWidth: 720 }}>
        <div className="text-center mb-5">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: 'var(--success)', fontSize: '2.5rem' }} className="mb-3" />
          <span className="eyebrow d-inline-flex justify-content-center mb-2">Order placed</span>
          <h1 className="font-display mb-2" style={{ fontSize: '2rem' }}>Thanks{state.name ? `, ${state.name.split(' ')[0]}` : ''}.</h1>
          <p className="text-muted-v">
            Order <span className="mono">{state.orderNumber}</span> is confirmed. Estimated delivery {deliveryDate}.
          </p>
        </div>

        <div className="card-vault p-4 mb-4">
          <h5 className="font-display mb-4" style={{ fontSize: '1rem' }}>Live order status</h5>
          <div className="d-flex justify-content-between position-relative">
            {STAGES.map((stage, i) => (
              <div key={stage.key} className="text-center flex-fill">
                <div
                  className="mx-auto mb-2 d-flex align-items-center justify-content-center"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: i <= stageIndex ? 'var(--success-soft)' : 'var(--surface-2)',
                    color: i <= stageIndex ? 'var(--success)' : 'var(--text-dim)',
                    border: `1px solid ${i <= stageIndex ? 'var(--success)' : 'var(--line-strong)'}`,
                    transition: 'all 0.4s ease',
                  }}
                >
                  <FontAwesomeIcon icon={stage.icon} />
                </div>
                <div className="mono" style={{ fontSize: '0.68rem', color: i <= stageIndex ? 'var(--text)' : 'var(--text-dim)' }}>
                  {stage.label}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4" style={{ height: 4, background: 'var(--surface-2)', borderRadius: 4, overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${(stageIndex / (STAGES.length - 1)) * 100}%`,
                background: 'var(--success)',
                transition: 'width 0.6s ease',
              }}
            />
          </div>
          {stageIndex < STAGES.length - 1 ? (
            <p className="text-muted-v small mt-3 mb-0">Updating live — this page refreshes status automatically.</p>
          ) : (
            <p className="small mt-3 mb-0" style={{ color: 'var(--success)' }}>Your order has shipped!</p>
          )}
        </div>

        <div className="text-center">
          <Link to="/shop" className="btn-vault btn-vault-primary me-3">Keep shopping</Link>
          <Link to="/" className="btn-vault btn-vault-outline">
            <FontAwesomeIcon icon={faHouse} /> Home
          </Link>
        </div>
      </div>
    </section>
  );
}
