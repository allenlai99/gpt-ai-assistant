'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '../../components/api';

type Client = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
};

export default function ClientsPage() {
  const [items, setItems] = useState<Client[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try { const data = await apiFetch('/clients'); setItems(data.items); } catch (e: any) { setError(e.message); }
  }

  useEffect(() => { load(); }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await apiFetch('/clients', { method: 'POST', body: JSON.stringify({ name, email, phone }) });
      setName(''); setEmail(''); setPhone('');
      await load();
    } catch (e: any) { setError(e.message); }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium">客戶</h2>
      <form onSubmit={onCreate} className="bg-white p-4 rounded border grid grid-cols-1 md:grid-cols-4 gap-2">
        <input className="border p-2 rounded" placeholder="姓名" value={name} onChange={e=>setName(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="border p-2 rounded" placeholder="電話" value={phone} onChange={e=>setPhone(e.target.value)} />
        <button className="md:col-span-4 bg-black text-white py-2 rounded">新增</button>
      </form>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <div className="grid gap-2">
        {items.map(it => (
          <div key={it.id} className="bg-white p-4 rounded border">
            <div className="font-medium">{it.name}</div>
            <div className="text-sm text-gray-600">{it.email || '—'} · {it.phone || '—'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}