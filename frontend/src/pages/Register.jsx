import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'buyer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await api.register(form);
      localStorage.setItem('bhoomi_user', JSON.stringify(user));
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl text-ink mb-6">Create an account</h1>
      <form onSubmit={submit} className="space-y-4 bg-sand p-6 rounded-xl2 border border-ink/10">
        <input
          required
          type="text"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
        />
        <div className="flex gap-4 text-sm text-ink/70">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="role"
              checked={form.role === 'buyer'}
              onChange={() => setForm((f) => ({ ...f, role: 'buyer' }))}
            />
            I'm looking for a property
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="role"
              checked={form.role === 'agent'}
              onChange={() => setForm((f) => ({ ...f, role: 'agent' }))}
            />
            I'm an agent/owner
          </label>
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-moss hover:bg-moss-dark text-paper font-medium rounded-lg px-4 py-2.5 text-sm transition-colors disabled:opacity-60"
        >
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>
      <p className="text-sm text-ink/60 mt-4">
        Already have an account?{' '}
        <Link to="/login" className="text-moss-dark hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
