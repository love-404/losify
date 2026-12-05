import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

function useAfterAuth() {
  const navigate = useNavigate();
  const location = useLocation();
  return () => navigate(location.state?.from || '/', { replace: true });
}

export function Login() {
  const { login } = useAuth();
  const done = useAfterAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(form.email, form.password);
      done();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="container page auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <h1 className="serif-lg">Welcome back</h1>
        <p className="muted">Log in to report items and track your claims.</p>
        <div className="field"><label>Email</label><input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@college.edu" /></div>
        <div className="field"><label>Password</label><input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-dark full" disabled={busy}>{busy ? 'Logging in…' : 'Login'} <ArrowRight size={15} /></button>
        <p className="muted small center-text">New here? <Link to="/register" state={location.state} className="link-inline">Create an account</Link></p>
      </form>
    </div>
  );
}

export function Register() {
  const { register } = useAuth();
  const done = useAfterAuth();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await register(form);
      done();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="container page auth-wrap">
      <form className="card auth-card" onSubmit={submit}>
        <h1 className="serif-lg">Create your account</h1>
        <p className="muted">Your phone and email are shared only when you approve a claim request.</p>
        <div className="field"><label>Full name</label><input required value={form.name} onChange={set('name')} /></div>
        <div className="field"><label>Email</label><input type="email" required value={form.email} onChange={set('email')} placeholder="you@college.edu" /></div>
        <div className="field"><label>Phone number</label><input type="tel" required value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" /></div>
        <div className="field"><label>Year &amp; Branch <span className="muted">(optional)</span></label><input value={form.course} onChange={set('course')} placeholder="3rd Year • ECE" /></div>
        <div className="field"><label>Password</label><input type="password" required minLength={6} value={form.password} onChange={set('password')} placeholder="At least 6 characters" /></div>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-dark full" disabled={busy}>{busy ? 'Creating…' : 'Create account'} <ArrowRight size={15} /></button>
        <p className="muted small center-text">Already registered? <Link to="/login" state={location.state} className="link-inline">Login</Link></p>
      </form>
    </div>
  );
}
