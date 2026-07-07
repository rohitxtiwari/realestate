import { useState } from 'react';

const PROPERTY_TYPES = [
  'Apartment',
  'Villa',
  'Independent House',
  'Bungalow',
  'Cottage',
  'Studio',
];

export default function SearchFilters({ initial = {}, onSearch, compact = false }) {
  const [form, setForm] = useState({
    location: initial.location || '',
    listingType: initial.listingType || '',
    type: initial.type || '',
    minPrice: initial.minPrice || '',
    maxPrice: initial.maxPrice || '',
    bedrooms: initial.bedrooms || '',
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function submit(e) {
    e.preventDefault();
    onSearch(form);
  }

  return (
    <form
      onSubmit={submit}
      className={`bg-white/70 border border-ink/10 rounded-xl2 shadow-sm p-4 sm:p-5 grid gap-3 ${
        compact ? 'grid-cols-2 sm:grid-cols-6' : 'grid-cols-1 sm:grid-cols-6'
      }`}
    >
      <input
        type="text"
        placeholder="City, locality or PIN code"
        value={form.location}
        onChange={(e) => update('location', e.target.value)}
        className="col-span-2 sm:col-span-2 rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white focus:outline-none"
      />
      <select
        value={form.listingType}
        onChange={(e) => update('listingType', e.target.value)}
        className="rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
      >
        <option value="">Buy or rent</option>
        <option value="Sale">Buy</option>
        <option value="Rent">Rent</option>
      </select>
      <select
        value={form.type}
        onChange={(e) => update('type', e.target.value)}
        className="rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
      >
        <option value="">Property type</option>
        {PROPERTY_TYPES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <select
        value={form.bedrooms}
        onChange={(e) => update('bedrooms', e.target.value)}
        className="rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
      >
        <option value="">Bedrooms</option>
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>
            {n}+ bed
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="bg-moss hover:bg-moss-dark text-paper font-medium rounded-lg px-4 py-2 text-sm transition-colors"
      >
        Search
      </button>
      {!compact && (
        <div className="col-span-full flex gap-3">
          <input
            type="number"
            placeholder="Min price (₹)"
            value={form.minPrice}
            onChange={(e) => update('minPrice', e.target.value)}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
          />
          <input
            type="number"
            placeholder="Max price (₹)"
            value={form.maxPrice}
            onChange={(e) => update('maxPrice', e.target.value)}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm bg-white"
          />
        </div>
      )}
    </form>
  );
}
