# 03 - Componentes de UI (Visual e Interação)

Neste passo, vamos criar componentes visuais elegantes usando Tailwind CSS para exibir nossas mídias.

## Card de Mídia (MediaCard.tsx)

Crie `src/components/MediaCard.tsx`:

```tsx
import { MediaItem } from "@/types/media";

interface Props {
  item: MediaItem;
  onUpdate: (id: string) => void;
}

export default function MediaCard({ item, onUpdate }: Props) {
  const statusColors = {
    Pendente: "bg-gray-100 text-gray-800",
    "Em Andamento": "bg-blue-100 text-blue-800",
    Concluído: "bg-green-100 text-green-800",
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
      <img
        src={item.coverUrl || "/placeholder.png"}
        alt={item.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${statusColors[item.status]}`}
        >
          {item.status}
        </span>
        <h3 className="mt-2 text-lg font-bold text-gray-900 truncate">
          {item.title}
        </h3>
        <p className="text-sm text-gray-600">{item.creator}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-blue-600 font-medium">
            {item.progress}
          </span>
          <button
            onClick={() => onUpdate(item.id)}
            className="text-sm text-gray-500 hover:text-blue-600"
          >
            Editar
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

## Barra de Navegação (Navbar.tsx)

Crie `src/components/Navbar.tsx`:

```tsx
export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-tighter">MIDIALOG</h1>
        <div className="space-x-4">
          <a href="/" className="hover:underline">
            Dashboard
          </a>
          <a href="/stats" className="hover:underline">
            Estatísticas
          </a>
        </div>
      </div>
    </nav>
  );
}
```

---

## Design Premium com Tailwind

Note que usamos classes como `shadow-md`, `hover:shadow-lg`, `transition-shadow` e `tracking-tighter`. Esses detalhes fazem a aplicação parecer um produto finalizado e não apenas um exemplo básico.
