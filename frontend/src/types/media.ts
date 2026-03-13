export interface MediaItem {
  id: string;
  title: string;
  creator: string;
  type: string;
  category: string;
  status: 'Pendente' | 'Em Andamento' | 'Concluído';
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
