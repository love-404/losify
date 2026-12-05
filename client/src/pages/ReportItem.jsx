import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, CATEGORIES, LOCATIONS } from '../api.js';

// One form used for both "Report Lost" and "Report Found" (type is 'lost' or 'found')
export default function ReportItem({ type }) {
  const navigate = useNavigate();
  const isLost = type === 'lost';

  const [form, setForm] = useState({ name: '', category: '', description: '', location: '', date: '', time: '' });
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.name || !form.category || !form.description || !form.location || !form.date) {
      return setError('Please fill in all the fields marked with *');
    }

    // a photo is a file, so we send the form as FormData instead of JSON
    const data = new FormData();
    data.append('type', type);
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    if (image) data.append('image', image);

    setSaving(true);
    try {
      const result = await api('/items', { method: 'POST', form: data });
      navigate(`/items/${result.item._id}`);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold">{isLost ? 'Tell us about your lost item' : 'Found something?'}</h1>
      <p className="mb-6 mt-1 text-stone-600">
        {isLost
          ? 'The more details you give, the easier it is to get it back.'
          : 'Help someone get their belongings back. It only takes a minute.'}
      </p>

      <form onSubmit={handleSubmit} className="card space-y-4">
        <div>
          <label className="label">Item Name *</label>
          <input className="input" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Wallet, Water Bottle" />
        </div>

        <div>
          <label className="label">Category *</label>
          <select className="input" name="category" value={form.category} onChange={handleChange}>
            <option value="">Select category</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div>
          <label className="label">Description *</label>
          <textarea className="input" rows="3" name="description" value={form.description} onChange={handleChange} placeholder="Colour, brand, any special marks..." />
        </div>

        <div>
          <label className="label">Photo (optional)</label>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImage(e.target.files[0])} className="text-sm" />
          {image && <img src={URL.createObjectURL(image)} alt="Preview" className="mt-3 h-40 rounded-lg object-cover" />}
        </div>

        <div>
          <label className="label">{isLost ? 'Last seen location *' : 'Found location *'}</label>
          <select className="input" name="location" value={form.location} onChange={handleChange}>
            <option value="">Select location</option>
            {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Date *</label>
            <input className="input" type="date" name="date" value={form.date} onChange={handleChange} />
          </div>
          <div>
            <label className="label">Time</label>
            <input className="input" type="time" name="time" value={form.time} onChange={handleChange} />
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn btn-dark" disabled={saving}>{saving ? 'Submitting...' : 'Submit Report'}</button>
      </form>
    </div>
  );
}
