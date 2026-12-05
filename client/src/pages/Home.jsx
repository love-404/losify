import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import ItemCard from '../components/ItemCard.jsx';

export default function Home() {
  const [stats, setStats] = useState({ reported: 0, recovered: 0, users: 0 });
  const [items, setItems] = useState([]);

  useEffect(() => {
    api('/stats').then(setStats).catch(() => {});
    api('/items?limit=4').then((data) => setItems(data.items)).catch(() => {});
  }, []);

  return (
    <div>
      <section className="py-12 text-center">
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
          <span className="text-accent">Lost Something?</span>
          <br />
          We’ll help you find it.
        </h1>
        <p className="mt-4 text-stone-600">Reconnect with your belongings and our campus community.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/report-found" className="btn btn-dark">I found something</Link>
          <Link to="/report-lost" className="btn btn-outline">I lost something</Link>
        </div>
      </section>

      <section className="grid grid-cols-3 rounded-2xl bg-peach p-5 text-center">
        <div>
          <p className="text-2xl font-semibold">{stats.reported}</p>
          <p className="text-sm text-stone-600">Items Reported</p>
        </div>
        <div>
          <p className="text-2xl font-semibold">{stats.recovered}</p>
          <p className="text-sm text-stone-600">Items Recovered</p>
        </div>
        <div>
          <p className="text-2xl font-semibold">{stats.users}</p>
          <p className="text-sm text-stone-600">Active Users</p>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">Recently Reported Items</h2>
          <Link to="/browse" className="text-sm text-accent">Explore all items</Link>
        </div>

        {items.length === 0 ? (
          <p className="card text-center text-stone-500">No items reported yet. Items reported by students will show up here.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {items.map((item) => <ItemCard key={item._id} item={item} />)}
          </div>
        )}
      </section>
    </div>
  );
}
