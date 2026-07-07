import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/api';
import { formatINR } from '../services/locations';

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', phoneOrEmail: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  useEffect(() => {
    api
      .getProperty(id)
      .then(setProperty)
      .catch((err) => setError(err.message));
  }, [id]);

  async function submitInquiry(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      await api.sendInquiry({ propertyId: id, ...form });
      setStatus('sent');
      setForm({ name: '', phoneOrEmail: '', message: '' });
    } catch (err) {
      setStatus('error');
    }
  }

  if (error) {
    return <div className="max-w-4xl mx-auto px-6 py-16 text-red-700">{error}</div>;
  }
  if (!property) {
    return <div className="max-w-4xl mx-auto px-6 py-16 text-ink/50">Loading&hellip;</div>;
  }

  const priceLabel =
    property.listingType === 'Rent'
      ? `${formatINR(property.price)} / month`
      : formatINR(property.price);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl2 overflow-hidden mb-8">
        {property.images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${property.title} photo ${i + 1}`}
            className={`w-full object-cover ${i === 0 ? 'sm:col-span-2 aspect-[16/8]' : 'aspect-[4/3]'}`}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-2">
          <span className="text-xs uppercase tracking-wide text-clay font-medium">
            {property.listingType} &middot; {property.type}
          </span>
          <h1 className="font-display text-3xl text-ink mt-1">{property.title}</h1>
          <p className="text-ink/60 mt-1">
            {property.locality ? `${property.locality}, ` : ''}
            {property.city}, {property.state}
          </p>
          <p className="font-mono text-2xl text-moss-dark font-medium mt-4">{priceLabel}</p>

          <div className="flex gap-6 mt-5 pt-5 border-t border-ink/10 font-mono text-sm text-ink/70">
            <span>{property.bedrooms} bedrooms</span>
            <span>{property.bathrooms} bathrooms</span>
            <span>{property.area_sqft} sqft</span>
            <span>{property.floors} floor(s)</span>
          </div>

          <p className="text-ink/80 leading-relaxed mt-6">{property.description}</p>

          <h2 className="font-display text-xl text-ink mt-8 mb-3">Amenities</h2>
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((a) => (
              <span
                key={a}
                className="text-xs bg-sand border border-ink/10 rounded-full px-3 py-1.5 text-ink/70"
              >
                {a}
              </span>
            ))}
          </div>
        </div>

        {/* Inquiry / contact panel */}
        <aside className="bg-sand rounded-xl2 border border-ink/10 p-5 h-fit">
          <p className="text-sm text-ink/60 mb-1">Listed by</p>
          <p className="font-display text-lg text-ink">{property.agent?.name || 'Owner'}</p>
          {property.agent?.phone && (
            <p className="text-sm text-ink/70 mt-1">{property.agent.phone}</p>
          )}

          <form onSubmit={submitInquiry} className="mt-5 space-y-3">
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
              placeholder="I'm interested in this property..."
              rows={3}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-moss hover:bg-moss-dark text-paper font-medium rounded-lg px-4 py-2.5 text-sm transition-colors disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send inquiry'}
            </button>
            {status === 'sent' && (
              <p className="text-sm text-moss-dark">
                Sent — the {property.agent?.name ? 'agent' : 'owner'} will reach out soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-700">Something went wrong. Please try again.</p>
            )}
          </form>
        </aside>
      </div>
    </div>
  );
}
