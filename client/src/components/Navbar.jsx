import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  ['/', 'Home'],
  ['/browse', 'Browse Items'],
  ['/report-lost', 'Report Lost'],
  ['/report-found', 'Report Found'],
  ['/my-claims', 'My Claims'],
];

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-orange-100 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="text-lg font-semibold">
          Lost <span className="text-accent">&amp;</span> Found
        </Link>

        <nav className="flex flex-wrap gap-5 text-sm">
          {links.map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => (isActive ? 'font-medium text-accent' : 'text-stone-600 hover:text-ink')}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {user ? (
          <button onClick={logout} className="btn btn-dark">Logout</button>
        ) : (
          <Link to="/login" className="btn btn-dark">Login</Link>
        )}
      </div>
    </header>
  );
}
