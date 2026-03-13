# 04 - Lógica da Página Principal (Dashboard)

Neste passo, vamos juntar tudo: buscar os dados do backend e exibir na tela principal.

## Estrutura da Home (page.tsx)

Crie/edite `src/app/page.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { MediaItem } from "@/types/media";
import MediaCard from "@/components/MediaCard";

export default function Dashboard() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMedia();
  }, []);

  async function loadMedia() {
    try {
      setLoading(true);
      const data = await api.getMedia();
      setItems(data);
    } catch (error) {
      alert("Erro ao carregar mídias");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 font-inter">
            Menu Catálogo
          </h2>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition">
            + Adicionar Mídia
          </button>
        </header>

        {loading ? (
          <div className="text-center py-20 text-gray-500">
            Carregando mídias...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                onUpdate={(id) => console.log("Update", id)}
              />
            ))}
          </div>
        )}

        {!loading && items.length === 0 && (
          <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400">Nenhuma mídia cadastrada ainda.</p>
          </div>
        )}
      </div>
    </main>
  );
}
```

---

## O que acontece aqui?

1. **`'use client'`**: Indica que este é um componente de cliente, permitindo o uso de `useState` e `useEffect`.
2. **`useEffect`**: Dispara a busca de dados assim que a página carrega.
3. **Estado de Loading**: Proporciona uma melhor experiência de usuário enquanto o backend responde.
4. **Grid Responsivo**: O uso de `grid-cols-1 sm:grid-cols-2 ...` garante que o catálogo fique bonito em celulares e computadores.
