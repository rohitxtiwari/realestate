import { Link, NavLink } from 'react-router-dom';

const navLinkClass = ({ isActive }) =>
  `text-sm tracking-wide transition-colors ${
    isActive ? 'text-moss-dark font-medium' : 'text-ink/70 hover:text-ink'
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur border-b border-ink/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-tight text-ink">
          Bhoomi<span className="text-clay">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/listings?listingType=Sale" className={navLinkClass}>
            Buy
          </NavLink>
          <NavLink to="/listings?listingType=Rent" className={navLinkClass}>
            Rent
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            Admin
          </NavLink>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm text-ink/70 hover:text-ink hidden sm:inline"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="bg-moss hover:bg-moss-dark text-paper text-sm font-medium px-4 py-2 rounded-full transition-colors"
          >
            List a property
          </Link>
        </div>
      </div>
    </header>
  );
}
