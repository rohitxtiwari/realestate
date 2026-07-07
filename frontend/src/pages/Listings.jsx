import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchFilters from '../components/SearchFilters';
import PropertyCard from '../components/PropertyCard';
import { api } from '../services/api';

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const filters = Object.fromEntries(searchParams.entries());

  useEffect(() => {
    setLoading(true);
    api
      .getProperties(filters)
      .then((data) => {
        setResults(data.results);
        setError('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()]);

  function handleSearch(newFilters) {
    const cleaned = Object.fromEntries(
      Object.entries(newFilters).filter(([, v]) => v !== '')
    );
    setSearchParams(cleaned);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-display text-3xl text-ink mb-6">Listings</h1>
      <SearchFilters initial={filters} onSearch={handleSearch} compact />

      <div className="mt-8">
        {loading && <p className="text-ink/50 text-sm">Loading listings&hellip;</p>}
        {error && <p className="text-red-700 text-sm">{error}</p>}
        {!loading && !error && results.length === 0 && (
          <p className="text-ink/60 text-sm">
            No properties match those filters yet. Try widening your search.
          </p>
        )}
        <p className="text-sm text-ink/50 mb-4">{results.length} properties found</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
