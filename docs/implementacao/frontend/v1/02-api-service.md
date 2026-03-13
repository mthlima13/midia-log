# 02 - Serviço de API (Fetch & Headers)

Neste passo, vamos configurar como o frontend se comunica com o backend Spring Boot, garantindo que o header de identificação seja enviado em todas as requisições.

## Definição de Tipos (TypeScript)

Crie o arquivo `src/types/media.ts`:

```typescript
export interface MediaItem {
  id: string;
  title: string;
  creator: string;
  type: string;
  category: string;
  status: "Pendente" | "Em Andamento" | "Concluído";
  progress: string;
  rating: number;
  review: string;
  coverUrl: string;
  createdAt: string;
}

export interface MediaRequest {
  title: string;
  creator?: string;
  type: string;
  category?: string;
  status?: string;
  progress?: string;
  rating?: number;
  review?: string;
  coverUrl?: string;
}
```

---

## Client de API

Crie o arquivo `src/services/api.ts`. Vamos usar a API `fetch` nativa:

```typescript
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const USER_ID = process.env.NEXT_PUBLIC_USER_ID;

const getHeaders = () => ({
  "Content-Type": "application/json",
  "X-User-Id": USER_ID || "",
});

export const api = {
  async getMedia(): Promise<MediaItem[]> {
    const res = await fetch(`${BASE_URL}/api/media`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error("Falha ao buscar mídias");
    return res.json();
  },

  async createMedia(data: MediaRequest): Promise<MediaItem> {
    const res = await fetch(`${BASE_URL}/api/media`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Falha ao criar mídia");
    return res.json();
  },

  async updateMedia(id: string, data: MediaRequest): Promise<MediaItem> {
    const res = await fetch(`${BASE_URL}/api/media/${id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Falha ao atualizar mídia");
    return res.json();
  },

  async deleteMedia(id: string): Promise<void> {
    const res = await fetch(`${BASE_URL}/api/media/${id}`, {
      method: "DELETE",
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error("Falha ao deletar mídia");
  },
};
```

---

## Por que centralizar a API?

1. **Header Único**: Se amanhã precisarmos mudar o nome do header `X-User-Id`, mudamos em apenas um lugar.
2. **Tratamento de Erros**: Podemos adicionar lógica global de captura de erros aqui.
3. **Tipagem**: Garantimos que o resto do app use os dados com o formato correto via TypeScript.
