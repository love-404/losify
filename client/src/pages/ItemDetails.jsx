import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api, formatDate } from '../api.js';

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null); // { item, isOwner, myClaim, contact }
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function loadItem() {
    api(`/items/${id}`)
      .then(setData)
      .catch((err) => setError(err.message));
  }

  useEffect(loadItem, [id]);

  // run an API call, then reload the page data (or show the error)
  async function run(apiCall) {
    setError('');
    try {
      await apiCall();
      loadItem();
    } catch (err) {
      setError(err.message);
    }
  }

  const sendClaim = () => run(() => api('/claims', { method: 'POST', body: { itemId: id, message } }));
  const markRecovered = () => run(() => api(`/items/${id}/recover`, { method: 'PUT' }));

  async function deleteItem() {
    if (!window.confirm('Delete this report?')) return;
    try {
      await api(`/items/${id}`, { method: 'DELETE' });
      navigate('/browse');
    } catch (err) {
      setError(err.message);
    }
  }

  if (!data) return error ? <p className="error">{error}</p> : <p>Loading...</p>;

  const { item, isOwner, myClaim, contact } = data;
  const isFound = item.type === 'found';

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="overflow-hidden rounded-2xl bg-peach">
        {item.image ? (
          <img src={item.image} alt={item.name} className="w-full object-cover" />
        ) : (
          <div className="grid h-64 place-items-center text-stone-400">No photo</div>
        )}
      </div>

      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-semibold">{item.name}</h1>
          <span className={`rounded-full px-3 py-0.5 text-xs text-white ${isFound ? 'bg-green-600' : 'bg-accent'}`}>
            {isFound ? 'Found' : 'Lost'}
          </span>
          {item.status === 'recovered' && <span className="rounded-full bg-ink px-3 py-0.5 text-xs text-white">Recovered</span>}
        </div>

        <p className="mt-3 text-sm text-stone-600">
          {item.category} • {item.location} • {formatDate(item.date)}
        </p>
        <p className="mt-4">{item.description}</p>
        <p className="mt-2 text-sm text-stone-500">Reported by {item.reportedBy.name}</p>

        {error && <p className="error mt-4">{error}</p>}

        <div className="mt-6 rounded-2xl bg-peach p-5">
          {isOwner ? (
            <>
              <p className="font-medium">This is your report</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link to="/my-claims" className="btn btn-outline">View requests</Link>
                {item.status === 'open' && <button onClick={markRecovered} className="btn btn-dark">Mark as recovered</button>}
                <button onClick={deleteItem} className="btn btn-outline">Delete</button>
              </div>
            </>
          ) : contact ? (
            <>
              <p className="font-medium">Contact Details</p>
              <p className="mt-2">{contact.name}{contact.course && ` • ${contact.course}`}</p>
              <p className="text-sm text-stone-600">{contact.phone}</p>
              <div className="mt-3 flex gap-2">
                <a href={`tel:${contact.phone}`} className="btn btn-outline">Call</a>
                <a href={`mailto:${contact.email}`} className="btn btn-outline">Message</a>
              </div>
            </>
          ) : myClaim?.status === 'pending' ? (
            <p>Request sent. You’ll see the contact details here once the reporter approves it.</p>
          ) : myClaim?.status === 'rejected' ? (
            <p>The reporter declined your request.</p>
          ) : item.status === 'recovered' ? (
            <p>This item has already been recovered.</p>
          ) : (
            <>
              <p className="font-medium">{isFound ? 'Is this yours?' : 'Did you find this?'}</p>
              <textarea
                className="input mt-3"
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={isFound ? 'Tell something only the owner would know...' : 'Tell the owner where the item is...'}
              />
              <button onClick={sendClaim} className="btn btn-dark mt-3">
                {isFound ? 'Claim this item' : 'I found this'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
