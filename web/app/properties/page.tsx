'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../components/api';

type Property = {
  id: string;
  title: string;
  address: string;
  city: string;
  price?: number;
  areaSqm?: number;
  status: 'DRAFT' | 'ACTIVE' | 'SOLD' | 'ARCHIVED';
};

export default function PropertiesPage() {
  const [items, setItems] = useState<Property[]>([]);
  const [title, setTitle] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [price, setPrice] = useState<number | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try { const data = await apiFetch('/properties'); setItems(data.items); } catch (e: any) { setError(e.message); }
  }

  useEffect(() => { load(); }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await apiFetch('/properties', {
        method: 'POST',
        body: JSON.stringify({ title, address, city, price })
      });
      setTitle(''); setAddress(''); setCity(''); setPrice(undefined);
      await load();
    } catch (e: any) { setError(e.message); }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium">建物</h2>
      <form onSubmit={onCreate} className="bg-white p-4 rounded border grid grid-cols-1 md:grid-cols-4 gap-2">
        <input className="border p-2 rounded" placeholder="標題" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="border p-2 rounded" placeholder="地址" value={address} onChange={e=>setAddress(e.target.value)} />
        <input className="border p-2 rounded" placeholder="城市" value={city} onChange={e=>setCity(e.target.value)} />
        <input className="border p-2 rounded" placeholder="價格" value={price ?? ''} onChange={e=>setPrice(e.target.value? Number(e.target.value): undefined)} />
        <button className="md:col-span-4 bg-black text-white py-2 rounded">新增</button>
      </form>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <div className="grid gap-2">
        {items.map(it => (
          <div key={it.id} className="bg-white p-4 rounded border flex items-center justify-between">
            <div>
              <div className="font-medium">{it.title}</div>
              <div className="text-sm text-gray-600">{it.address} · {it.city}</div>
            </div>
            <div className="text-sm">{it.price ? `${it.price.toLocaleString()} 元` : '—'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}