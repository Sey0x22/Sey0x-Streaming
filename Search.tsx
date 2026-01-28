import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchContent } from './api';
import { Movie } from './types';
import MovieCard from './MovieCard';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSearch = async () => {
      if (query) {
        setLoading(true);
        const results = await searchContent(query);
        // Filter out people or items without posters to keep UI clean
        const filtered = results.filter(m => m.poster_path || m.backdrop_path);
        setMovies(filtered);
        setLoading(false);
      } else {
          setMovies([]);
      }
    };
    
    // Debounce is handled by input, but good to have a check here
    const timeoutId = setTimeout(fetchSearch, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="min-h-screen bg-[#141414] pt-24 px-4 md:px-10">
      <h2 className="text-2xl font-bold text-white mb-6">
        {query ? `Résultats pour "${query}"` : "Rechercher un film ou une série"}
      </h2>

      {loading ? (
         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 animate-pulse">
            {[...Array(12)].map((_, i) => (
                <div key={i} className="bg-zinc-800 h-60 rounded-md"></div>
            ))}
         </div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="transform transition-transform hover:scale-105">
                <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      ) : (
        query && <p className="text-zinc-500">Aucun résultat trouvé.</p>
      )}
    </div>
  );
};

export default Search;