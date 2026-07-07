import { useState } from 'react';
import { api } from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phoneOrEmail: '', message: '' });
  const [status, setStatus] = useState('idle');

  async function submit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      // General inquiries are tagged with propertyId "general"
      await api.sendInquiry({ propertyId: 'general', ...form });
      setStatus('sent');
      setForm({ name: '', phoneOrEmail: '', message: '' });
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl text-ink mb-2">Get in touch</h1>
      <p className="text-ink/60 mb-8">
        Have a question about buying, selling, or renting? Send us a note and our
        team will route it to the right agent.
      </p>
      <form onSubmit={submit} className="space-y-4 bg-sand p-6 rounded-xl2 border border-ink/10">
        <input
          required
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
        />
        <input
          required
          type="text"
          placeholder="Phone or email"
          value={form.phoneOrEmail}
          onChange={(e) => setForm((f) => ({ ...f, phoneOrEmail: e.target.value }))}
          className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
        />
        <textarea
          required
          placeholder="How can we help?"
          rows={5}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="bg-moss hover:bg-moss-dark text-paper font-medium rounded-lg px-5 py-2.5 text-sm transition-colors disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
        {status === 'sent' && <p className="text-sm text-moss-dark">Thanks — we'll be in touch.</p>}
        {status === 'error' && <p className="text-sm text-red-700">Something went wrong.</p>}
      </form>
    </div>
  );
}
