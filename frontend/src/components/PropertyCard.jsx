import { Link } from 'react-router-dom';
import { formatINR } from '../services/locations';

export default function PropertyCard({ property }) {
  const priceLabel =
    property.listingType === 'Rent' ? `${formatINR(property.price)}/mo` : formatINR(property.price);

  return (
    <Link
      to={`/property/${property.id}`}
      className="group block rounded-xl2 overflow-hidden bg-white/50 border border-ink/10 hover:shadow-lg transition-shadow"
    >
      <div className="aspect-[4/3] overflow-hidden bg-sand">
        <img
          src={property.images?.[0]}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs uppercase tracking-wide text-clay font-medium">
            {property.listingType}
          </span>
          <span className="text-xs text-ink/50">{property.type}</span>
        </div>
        <h3 className="font-display text-lg mt-1 text-ink leading-snug">{property.title}</h3>
        <p className="text-sm text-ink/60 mt-0.5">
          {property.locality ? `${property.locality}, ` : ''}
          {property.city}, {property.state}
        </p>
        <p className="font-mono text-base mt-2 text-moss-dark font-medium">{priceLabel}</p>
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-ink/10 text-xs font-mono text-ink/70">
          <span>{property.bedrooms} bd</span>
          <span>{property.bathrooms} ba</span>
          <span>{property.area_sqft} sqft</span>
        </div>
      </div>
    </Link>
  );
}
