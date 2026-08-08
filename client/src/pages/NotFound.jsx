import { Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';

export default function NotFound() {
  useSeo({ title: 'Page Not Found' });
  return (
    <div className="max-w-xl mx-auto px-4 py-32 text-center">
      <p className="font-mono text-sm text-gold tracking-widest">404</p>
      <h1 className="font-display text-3xl font-semibold text-ink mt-3">This page took a wrong turn</h1>
      <p className="text-ink-soft mt-3">The page you're looking for doesn't exist or may have moved.</p>
      <Link to="/" className="inline-flex mt-8 rounded-full bg-oxblood text-paper font-medium px-6 py-3 hover:bg-oxblood-dark transition-colors">
        Back to Home
      </Link>
    </div>
  );
}
