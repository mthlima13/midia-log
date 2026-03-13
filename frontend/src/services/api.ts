import { MediaItem, MediaRequest } from '@/types/media';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const USER_ID = process.env.NEXT_PUBLIC_USER_ID;

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'X-User-Id': USER_ID || '',
});

export const api = {
  async getMedia(): Promise<MediaItem[]> {
    const res = await fetch(`${BASE_URL}/api/media`, {
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error('Falha ao buscar mídias');
    return res.json();
  },

  async createMedia(data: MediaRequest): Promise<MediaItem> {
    const res = await fetch(`${BASE_URL}/api/media`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Falha ao criar mídia');
    return res.json();
  },

  async updateMedia(id: string, data: MediaRequest): Promise<MediaItem> {
    const res = await fetch(`${BASE_URL}/api/media/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Falha ao atualizar mídia');
    return res.json();
  },

  async deleteMedia(id: string): Promise<void> {
    const res = await fetch(`${BASE_URL}/api/media/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    if (!res.ok) throw new Error('Falha ao deletar mídia');
  }
};
