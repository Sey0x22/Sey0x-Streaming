import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchMovies } from './api';
import requests from './api';
import { Movie } from './types';
import MovieCard from './MovieCard';

const Category: React.FC = () => {
  const { type } = useParams<{ type: string }>(); // 'movie' or 'tv'
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadContent = async () => {
      setLoading(true);
      let url = "";
      
      if (type === 'movie') {
          url = requests.fetchMovies;
      } else if (type === 'tv') {
          url = requests.fetchSeries;
      } else if (type === 'new') {
          url = requests.fetchTrending;
      }

      if (url) {
          const results = await fetchMovies(url);
          setMovies(results);
      }
      setLoading(false);
    };

    loadContent();
  }, [type]);

  const getTitle = () => {
      switch(type) {
          case 'movie': return 'Tous les Films';
          case 'tv': return 'Toutes les Séries';
          case 'new': return 'Nouveautés & Tendances';
          default: return 'Liste';
      }
  }

  return (
    <div className="min-h-screen bg-[#141414] pt-24 px-4 md:px-10">
      <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-[#e50914] pl-4">
        {getTitle()}
      </h2>

      {loading ? (
         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 animate-pulse">
            {[...Array(12)].map((_, i) => (
                <div key={i} className="bg-zinc-800 h-64 rounded-md"></div>
            ))}
         </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-y-8 gap-x-4">
          {movies.map((movie) => (
            <div key={movie.id} className="transform transition-transform hover:scale-105">
                <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Category;