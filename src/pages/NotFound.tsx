import { Link } from 'react-router-dom';
import VaultDial from '../components/VaultDial';

export default function NotFound() {
  return (
    <section className="section d-flex align-items-center" style={{ minHeight: '70vh' }}>
      <div className="container-v text-center">
        <div className="d-flex justify-content-center mb-4">
          <VaultDial progress={0.25} primaryText="404" secondaryText="LOCKED" size={140} variant="warning" />
        </div>
        <h1 className="font-display mb-2" style={{ fontSize: '1.8rem' }}>This vault is empty.</h1>
        <p className="text-muted-v mb-4">The page you're looking for doesn't exist or the drop has ended.</p>
        <Link to="/" className="btn-vault btn-vault-primary">Back to home</Link>
      </div>
    </section>
  );
}
