import { FetchResponse, Movie } from './types';

const API_KEY = '755455666a3a87e7ddd16ac8224b5548';
const BASE_URL = 'https://api.themoviedb.org/3';

const requests = {
  fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=fr-FR`,
  fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213&language=fr-FR`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=fr-FR`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28&language=fr-FR`,
  fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35&language=fr-FR`,
  fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27&language=fr-FR`,
  fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749&language=fr-FR`,
  fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99&language=fr-FR`,
  search: `/search/multi?api_key=${API_KEY}&language=fr-FR&include_adult=false&query=`,
  // New Categories
  fetchMovies: `/discover/movie?api_key=${API_KEY}&language=fr-FR&sort_by=popularity.desc`,
  fetchSeries: `/discover/tv?api_key=${API_KEY}&language=fr-FR&sort_by=popularity.desc`,
};

export const fetchMovies = async (url: string): Promise<Movie[]> => {
  try {
    const response = await fetch(`${BASE_URL}${url}`);
    const data: FetchResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error("Failed to fetch movies:", error);
    return [];
  }
};

export const searchContent = async (query: string): Promise<Movie[]> => {
  if (!query) return [];
  return fetchMovies(`${requests.search}${encodeURIComponent(query)}`);
};

export const getImageUrl = (path: string | null, size: 'original' | 'w500' = 'original') => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export default requests;