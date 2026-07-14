import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || form.password.length < 6) {
      setError('Fill in your name, a valid email, and a password of at least 6 characters.');
      return;
    }
    setError('');
    navigate('/');
  };

  return (
    <section className="section d-flex align-items-center" style={{ minHeight: '70vh' }}>
      <div className="container-v" style={{ maxWidth: 440 }}>
        <div className="card-vault p-4 p-md-5">
          <div className="text-center mb-4">
            <FontAwesomeIcon icon={faUserPlus} style={{ color: 'var(--accent)', fontSize: '1.4rem' }} className="mb-3" />
            <h1 className="font-display" style={{ fontSize: '1.6rem' }}>Create your account</h1>
            <p className="text-muted-v small mb-0">Get first access to flash drops and restocks that never happen.</p>
          </div>
          <form onSubmit={handleSubmit}>
            {error && <div className="alert" role="alert" style={{ background: 'var(--accent-soft)', color: 'var(--accent)', fontSize: '0.85rem' }}>{error}</div>}
            <div className="mb-3">
              <span className="form-label-vault">Full name</span>
              <input className="form-control form-control-vault" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="mb-3">
              <span className="form-label-vault">Email</span>
              <input type="email" className="form-control form-control-vault" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="mb-4">
              <span className="form-label-vault">Password</span>
              <input type="password" className="form-control form-control-vault" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            <button className="btn-vault btn-vault-primary w-100 mb-3" type="submit">Create account</button>
            <p className="text-center text-muted-v small mb-0">
              Already a member? <Link to="/login" style={{ color: 'var(--accent)' }}>Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
