import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, formatDateTime } from '../api.js';

const STATUS = {
  pending: { label: 'Pending', style: 'bg-yellow-100 text-yellow-800' },
  contact_shared: { label: 'Contact Shared', style: 'bg-green-100 text-green-800' },
  rejected: { label: 'Rejected', style: 'bg-red-100 text-red-700' },
};

const FILTERS = [
  ['all', 'All Claims'],
  ['contact_shared', 'Contact Shared'],
  ['pending', 'Pending'],
  ['rejected', 'Rejected'],
];

function StatusBadge({ status }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS[status].style}`}>{STATUS[status].label}</span>;
}

export default function MyClaims() {
  const [mine, setMine] = useState([]); // requests I sent
  const [received, setReceived] = useState([]); // requests on my items
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  function loadClaims() {
    api('/claims/mine').then((data) => setMine(data.claims)).catch((err) => setError(err.message));
    api('/claims/received').then((data) => setReceived(data.claims)).catch((err) => setError(err.message));
  }

  useEffect(loadClaims, []);

  async function respond(claim, status) {
    try {
      await api(`/claims/${claim._id}/status`, { method: 'PUT', body: { status } });
      loadClaims();
    } catch (err) {
      setError(err.message);
    }
  }

  const shownClaims = filter === 'all' ? mine : mine.filter((claim) => claim.status === filter);

  return (
    <div>
      <h1 className="text-3xl font-semibold">My Claims</h1>
      <p className="mb-5 text-stone-600">Track the status of your claim requests.</p>

      {error && <p className="error mb-4">{error}</p>}

      <div className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map(([value, label]) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`rounded-full border px-4 py-1 text-sm ${filter === value ? 'border-ink bg-ink text-white' : 'border-orange-200 bg-white'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="card divide-y divide-orange-100 py-2">
        {shownClaims.length === 0 && <p className="py-6 text-center text-stone-500">No claims here yet.</p>}
        {shownClaims.map((claim) => (
          <div key={claim._id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <p className="font-medium">{claim.item.name}</p>
              <p className="text-sm text-stone-500">Claimed on: {formatDateTime(claim.createdAt)}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={claim.status} />
              <Link to={`/items/${claim.item._id}`} className="btn btn-outline">View Details</Link>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mb-3 mt-10 text-xl font-semibold">Requests on my items</h2>
      <div className="card divide-y divide-orange-100 py-2">
        {received.length === 0 && <p className="py-6 text-center text-stone-500">Nobody has sent a request on your items yet.</p>}
        {received.map((claim) => (
          <div key={claim._id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <p className="font-medium">{claim.item.name}</p>
              <p className="text-sm text-stone-500">
                {claim.claimant.name}{claim.claimant.course && ` • ${claim.claimant.course}`} • {claim.claimant.phone}
              </p>
              {claim.message && <p className="text-sm italic text-stone-500">“{claim.message}”</p>}
            </div>
            {claim.status === 'pending' ? (
              <div className="flex gap-2">
                <button onClick={() => respond(claim, 'contact_shared')} className="btn btn-dark">Share contact</button>
                <button onClick={() => respond(claim, 'rejected')} className="btn btn-outline">Reject</button>
              </div>
            ) : (
              <StatusBadge status={claim.status} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
