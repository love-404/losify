import { useEffect, useState } from 'react';
import { api, CATEGORIES } from '../api.js';
import ItemCard from '../components/ItemCard.jsx';

export default function Browse() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState(''); // what is typed in the box
  const [query, setQuery] = useState(''); // what we actually searched for
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState('');

  // load items again whenever the category, search or page changes
  useEffect(() => {
    const params = new URLSearchParams({ page });
    if (category !== 'All') params.set('category', category);
    if (query) params.set('q', query);

    api(`/items?${params}`)
      .then((data) => {
        setItems(data.items);
        setPages(data.pages);
      })
      .catch((err) => setError(err.message));
  }, [category, query, page]);

  function handleSearch(e) {
    e.preventDefault();
    setQuery(search);
    setPage(1);
  }

  function chooseCategory(name) {
    setCategory(name);
    setPage(1);
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Browse Items</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input className="input" placeholder="Search items..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn btn-dark">Search</button>
        </form>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {['All', ...CATEGORIES].map((name) => (
          <button
            key={name}
            onClick={() => chooseCategory(name)}
            className={`rounded-full border px-4 py-1 text-sm ${category === name ? 'border-ink bg-ink text-white' : 'border-orange-200 bg-white'}`}
          >
            {name}
          </button>
        ))}
      </div>

      {error && <p className="error mb-4">{error}</p>}

      {items.length === 0 ? (
        <p className="card text-center text-stone-500">No items found. Items reported by students will appear here.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((item) => <ItemCard key={item._id} item={item} />)}
        </div>
      )}

      {pages > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map((number) => (
            <button
              key={number}
              onClick={() => setPage(number)}
              className={`h-8 w-8 rounded-lg border text-sm ${page === number ? 'border-ink bg-ink text-white' : 'border-orange-200 bg-white'}`}
            >
              {number}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
