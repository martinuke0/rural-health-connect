'use client';
import { useState } from 'react';
import { providers } from '../lib/providers';

export default function Home() {
  const [search, setSearch] = useState('');
  const [teleOnly, setTeleOnly] = useState(false);

  const results = providers.filter(p =>
    (p.city.toLowerCase().includes(search.toLowerCase()) || p.name.toLowerCase().includes(search.toLowerCase())) &&
    (!teleOnly || p.telehealth)
  );

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-2">Rural Health Connect</h1>
      <p className="text-center text-gray-700 mb-8">Primary care and telehealth where doctors are scarce.</p>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          className="flex-1 border rounded-lg px-4 py-3"
          placeholder="Search location or clinic..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={teleOnly} onChange={e => setTeleOnly(e.target.checked)} />
          Telehealth only
        </label>
      </div>

      <div className="space-y-6">
        {results.map(p => (
          <div key={p.id} className="bg-white p-6 rounded-xl shadow border">
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="text-sky-700">{p.type} • {p.city}</p>
            {p.telehealth && <span className="inline-block mt-2 bg-green-100 text-green-800 text-sm px-3 py-1 rounded">Telehealth available</span>}
            <a href={`tel:${p.phone}`} className="mt-4 inline-block bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700">Request / Call</a>
          </div>
        ))}
      </div>

      {results.length === 0 && <p className="text-center text-gray-500">No providers found. Rural shortages are real — try broader search.</p>}
    </main>
  );
}
