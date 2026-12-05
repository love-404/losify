import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-orange-100 py-5 text-center text-sm text-stone-500">
      © {new Date().getFullYear()} Lost &amp; Found. All rights reserved. ·{' '}
      <Link to="/about" className="hover:text-accent">About</Link>
    </footer>
  );
}
