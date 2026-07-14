import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock } from '@fortawesome/free-solid-svg-icons';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setError('Enter a valid email and a password of at least 4 characters.');
      return;
    }
    setError('');
    navigate('/');
  };

  return (
    <section className="section d-flex align-items-center" style={{ minHeight: '70vh' }}>
      <div className="container-v" style={{ maxWidth: 420 }}>
        <div className="card-vault p-4 p-md-5">
          <div className="text-center mb-4">
            <FontAwesomeIcon icon={faLock} style={{ color: 'var(--accent)', fontSize: '1.4rem' }} className="mb-3" />
            <h1 className="font-display" style={{ fontSize: '1.6rem' }}>Welcome back</h1>
            <p className="text-muted-v small mb-0">Sign in to track your drops and orders.</p>
          </div>
          <form onSubmit={handleSubmit}>
            {error && <div className="alert" role="alert" style={{ background: 'var(--accent-soft)', color: 'var(--accent)', fontSize: '0.85rem' }}>{error}</div>}
            <div className="mb-3">
              <span className="form-label-vault">Email</span>
              <input type="email" className="form-control form-control-vault" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="mb-4">
              <span className="form-label-vault">Password</span>
              <input type="password" className="form-control form-control-vault" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button className="btn-vault btn-vault-primary w-100 mb-3" type="submit">Sign in</button>
            <p className="text-center text-muted-v small mb-0">
              No account yet? <Link to="/register" style={{ color: 'var(--accent)' }}>Create one</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
