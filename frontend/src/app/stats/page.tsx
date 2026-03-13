'use client';

import { useEffect, useState } from 'react';
import { api } from '@/services/api';
import { MediaItem } from '@/types/media';
import Navbar from '@/components/Navbar';

export default function StatsPage() {
  const [items, setItems] = useState<MediaItem[]>([]);

  useEffect(() => {
    api.getMedia().then(setItems).catch(console.error);
  }, []);

  const total = items.length;
  const byStatus = (status: string) => items.filter(i => i.status === status).length;
  const byType = (type: string) => items.filter(i => i.type === type).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="p-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Estatísticas de Consumo</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <StatCard title="Total de Itens" value={total} color="bg-blue-600" />
            <StatCard title="Em Andamento" value={byStatus('Em Andamento')} color="bg-amber-500" />
            <StatCard title="Concluídos" value={byStatus('Concluído')} color="bg-emerald-600" />
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6 text-gray-800">Por Categoria</h3>
            <ul className="space-y-4">
              {['Livro', 'Filme', 'Série', 'Música'].map(type => (
                <li key={type} className="flex justify-between items-center border-b border-gray-50 pb-2">
                  <span className="text-gray-600 font-medium">{type}s</span>
                  <span className="font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-sm">
                    {byType(type)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, color }: { title: string, value: number, color: string }) {
  return (
    <div className={`${color} text-white p-8 rounded-3xl shadow-xl transform hover:scale-105 transition-transform`}>
      <p className="text-xs opacity-90 uppercase font-black tracking-widest">{title}</p>
      <p className="text-5xl font-black mt-2">{value}</p>
    </div>
  );
}
