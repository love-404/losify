import { Link } from 'react-router-dom';
import { timeAgo } from '../api.js';

// One item in the grid (used on Home and Browse)
export default function ItemCard({ item }) {
  const isLost = item.type === 'lost';

  return (
    <Link to={`/items/${item._id}`} className="block overflow-hidden rounded-xl border border-orange-100 bg-white hover:shadow-md">
      <div className="relative aspect-[4/3] bg-peach">
        {item.image ? (
          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-sm text-stone-400">No photo</div>
        )}
        <span className={`absolute left-2 top-2 rounded-full px-3 py-0.5 text-xs text-white ${isLost ? 'bg-accent' : 'bg-green-600'}`}>
          {isLost ? 'Lost' : 'Found'}
        </span>
      </div>

      <div className="p-3">
        <h3 className="text-sm font-medium">{item.name}</h3>
        <p className="mt-1 text-xs text-accent">
          {item.location} • {timeAgo(item.createdAt)}
        </p>
      </div>
    </Link>
  );
}
