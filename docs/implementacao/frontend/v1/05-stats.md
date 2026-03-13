# 05 - Visualização de Estatísticas (Overview)

Neste passo, vamos criar uma página simples para mostrar o resumo do consumo de mídias do usuário.

## Página de Estatísticas (stats/page.tsx)

Crie o arquivo `src/app/stats/page.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { MediaItem } from "@/types/media";

export default function StatsPage() {
  const [items, setItems] = useState<MediaItem[]>([]);

  useEffect(() => {
    api.getMedia().then(setItems);
  }, []);

  const total = items.length;
  const byStatus = (status: string) =>
    items.filter((i) => i.status === status).length;
  const byType = (type: string) => items.filter((i) => i.type === type).length;

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Estatísticas de Consumo</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard title="Total de Itens" value={total} color="bg-blue-500" />
          <StatCard
            title="Em Andamento"
            value={byStatus("Em Andamento")}
            color="bg-yellow-500"
          />
          <StatCard
            title="Concluídos"
            value={byStatus("Concluído")}
            color="bg-green-500"
          />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-semibold mb-4">Por Categoria</h3>
          <ul className="space-y-3">
            {["Livro", "Filme", "Série", "Música"].map((type) => (
              <li key={type} className="flex justify-between items-center">
                <span className="text-gray-600">{type}s</span>
                <span className="font-bold">{byType(type)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div className={`${color} text-white p-6 rounded-2xl shadow-lg`}>
      <p className="text-sm opacity-80 uppercase font-bold">{title}</p>
      <p className="text-4xl font-black mt-1">{value}</p>
    </div>
  );
}
```

---

## Minimalismo e Valor

Mesmo sendo uma página simples, a separação por cores e o uso de cards de destaque (`StatCard`) entregam o valor de "Estatísticas de Consumo" prometido no Pitch do produto sem a necessidade de bibliotecas complexas de gráficos inicialmente.
