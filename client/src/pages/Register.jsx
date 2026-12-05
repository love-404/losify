import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', password: '' });
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await register(form);
      navigate(location.state?.from || '/');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-semibold">Create account</h1>

      <div>
        <label className="label">Full name</label>
        <input className="input" name="name" required value={form.name} onChange={handleChange} />
      </div>
      <div>
        <label className="label">Email</label>
        <input className="input" type="email" name="email" required value={form.email} onChange={handleChange} />
      </div>
      <div>
        <label className="label">Phone number</label>
        <input className="input" name="phone" required value={form.phone} onChange={handleChange} />
      </div>
      <div>
        <label className="label">Year &amp; Branch (optional)</label>
        <input className="input" name="course" placeholder="3rd Year • ECE" value={form.course} onChange={handleChange} />
      </div>
      <div>
        <label className="label">Password</label>
        <input className="input" type="password" name="password" required minLength="6" value={form.password} onChange={handleChange} />
      </div>

      {error && <p className="error">{error}</p>}

      <button className="btn btn-dark w-full">Create account</button>
      <p className="text-center text-sm text-stone-600">
        Already registered? <Link to="/login" state={location.state} className="text-accent">Login</Link>
      </p>
    </form>
  );
}
