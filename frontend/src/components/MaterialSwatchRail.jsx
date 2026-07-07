import { useNavigate } from 'react-router-dom';
import { INDIAN_CITIES } from '../services/locations';

const MATERIAL_SWATCH = {
  sandstone: 'bg-sandstone',
  teak: 'bg-teak',
  granite: 'bg-granite',
  basalt: 'bg-basalt',
  clay: 'bg-clay',
};

const MATERIAL_LABEL = {
  sandstone: 'Sandstone',
  teak: 'Teakwood',
  granite: 'Granite',
  basalt: 'Basalt',
  clay: 'Terracotta',
};

// A distinctive way to browse locations: instead of generic city pills,
// each city is represented as a small material swatch tied to the stone
// or wood traditionally used in that region's architecture.
export default function MaterialSwatchRail() {
  const navigate = useNavigate();

  return (
    <div className="flex gap-4 overflow-x-auto pb-3 -mx-6 px-6 sm:mx-0 sm:px-0">
      {INDIAN_CITIES.map(({ city, state, material }) => (
        <button
          key={city}
          onClick={() => navigate(`/listings?location=${encodeURIComponent(city)}`)}
          className="material-swatch flex-shrink-0 w-32 text-left rounded-xl2 overflow-hidden border border-ink/10 bg-white/40"
        >
          <div className={`h-16 ${MATERIAL_SWATCH[material]}`} />
          <div className="p-3">
            <p className="font-display text-base leading-tight text-ink">{city}</p>
            <p className="text-xs text-ink/60 font-mono mt-1">{MATERIAL_LABEL[material]}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
