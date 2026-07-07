import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchFilters from '../components/SearchFilters';
import PropertyCard from '../components/PropertyCard';
import MaterialSwatchRail from '../components/MaterialSwatchRail';
import { api } from '../services/api';

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getProperties()
      .then((data) => setFeatured(data.results.slice(0, 3)))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  function handleSearch(filters) {
    const params = new URLSearchParams(filters);
    navigate(`/listings?${params.toString()}`);
  }

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-clay mb-4">
          Property portal &middot; India
        </p>
        <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] max-w-3xl text-ink">
          Find a home, <span className="italic text-moss-dark">not just a house</span>
        </h1>
        <p className="mt-5 max-w-xl text-ink/70 text-lg">
          Browse verified listings across India's cities, filter by what actually
          matters to you, and talk directly to the owner or agent — no middlemen,
          no guesswork.
        </p>

        <div className="mt-8">
          <SearchFilters onSearch={handleSearch} />
        </div>
      </section>

      {/* Browse by city */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="font-display text-2xl text-ink mb-1">Browse by city</h2>
        <p className="text-sm text-ink/60 mb-4">
          Each swatch reflects the material that shapes that city's homes.
        </p>
        <MaterialSwatchRail />
      </section>

      {/* Featured listings */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-end justify-between mb-4">
          <h2 className="font-display text-2xl text-ink">Featured listings</h2>
          <button
            onClick={() => navigate('/listings')}
            className="text-sm text-moss-dark hover:underline"
          >
            View all &rarr;
          </button>
        </div>
        {loading ? (
          <p className="text-ink/50 text-sm">Loading listings&hellip;</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl text-ink mb-8">How Bhoomi works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              title: 'Search with real filters',
              body: 'Narrow by budget, city, property type and amenities — not endless scrolling.',
            },
            {
              title: 'Talk to the source',
              body: 'Send an inquiry straight to the owner or agent listed on the property.',
            },
            {
              title: 'Decide with confidence',
              body: 'Photos, specs and honest descriptions, so there are no surprises later.',
            },
          ].map((step, i) => (
            <div key={step.title} className="bg-sand rounded-xl2 p-6 border border-ink/10">
              <p className="font-mono text-xs text-clay mb-3">0{i + 1}</p>
              <h3 className="font-display text-lg text-ink mb-2">{step.title}</h3>
              <p className="text-sm text-ink/70">{step.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
