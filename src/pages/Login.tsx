import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { useAuthStore } from '../store/authStore';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const setAuth = useAuthStore(state => state.setAuth);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      setAuth(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al iniciar sesión');
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--brown-bg)', overflow: 'hidden' }}>
      <div className="saas-card" style={{ width: '400px', background: 'var(--brown-main)', border: '1px solid var(--border)', color: 'var(--text-invert)' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '28px', color: 'var(--brown-bg)', marginBottom: '8px', fontWeight: 700 }}>Bienvenido</h2>
          <p style={{ color: 'var(--brown-light)', fontSize: '15px' }}>Ingresa a tu cuenta UML Flow</p>
        </div>
        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', padding: '12px', borderRadius: '8px', marginBottom: '24px', fontSize: '13px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="label">Correo Electrónico</label>
            <input
              type="email"
              placeholder="tu@correo.com"
              className="saas-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{ background: 'var(--brown-bg)', color: 'var(--brown-dark)', border: '1px solid var(--border)' }}
            />
          </div>
          <div className="form-group">
            <label className="label">Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              className="saas-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={{ background: 'var(--brown-bg)', color: 'var(--brown-dark)', border: '1px solid var(--border)' }}
            />
          </div>
          <button type="submit" className="saas-button" style={{ marginTop: '8px', background: 'var(--accent)', color: 'var(--text-invert)', border: 'none' }}>
            Iniciar Sesión
          </button>
        </form>
        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: 'var(--brown-light)' }}>
          ¿No tienes cuenta? <Link to="/register" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Regístrate</Link>
        </div>
      </div>
    </div>
  );
};
