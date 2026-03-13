'use client';

import { useEffect, useState } from 'react';
import { api } from '@/services/api';
import { MediaItem } from '@/types/media';
import MediaCard from '@/components/MediaCard';
import Navbar from '@/components/Navbar';

export default function Dashboard() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadMedia();
  }, []);

  async function loadMedia() {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getMedia();
      setItems(data);
    } catch (err) {
      console.error("Erro ao carregar mídias", err);
      setError("Não foi possível carregar o catálogo. Verifique se o backend está ativo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="p-8">
        <div className="max-w-7xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Meu Catálogo</h2>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition shadow-md">
              + Adicionar Mídia
            </button>
          </header>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-8">
              {error}
              <button 
                onClick={loadMedia}
                className="ml-4 underline font-bold"
              >
                Tentar novamente
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-500">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <span>Sincronizando sua biblioteca...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {items.map((item: MediaItem) => (
                <MediaCard 
                  key={item.id} 
                  item={item} 
                  onUpdate={(id) => console.log('Update', id)} 
                />
              ))}
            </div>
          )}

          {!loading && !error && items.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100 shadow-sm">
              <p className="text-gray-400 font-medium text-lg">Parece que sua estante está vazia.</p>
              <p className="text-gray-400 text-sm mt-1">Clique no botão acima para começar seu catálogo!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
