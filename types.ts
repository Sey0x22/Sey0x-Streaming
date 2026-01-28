export interface Movie {
  id: number;
  title?: string;
  name?: string; // For TV shows
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  media_type?: 'movie' | 'tv';
  release_date?: string;
  first_air_date?: string;
}

export interface VideoServer {
  name: string;
  urlGenerator: (id: string, type: 'movie' | 'tv', season?: number, episode?: number) => string;
}

export interface FetchResponse {
  results: Movie[];
}