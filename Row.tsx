import React, { useEffect, useState } from 'react';
import { fetchMovies } from './api';
import { Movie } from './types';
import MovieCard from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  title: string;
  fetchUrl: string;
  isLargeRow?: boolean;
}

const Row: React.FC<Props> = ({ title, fetchUrl, isLargeRow = false }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const rowId = React.useId();

  useEffect(() => {
    const fetchData = async () => {
      const results = await fetchMovies(fetchUrl);
      setMovies(results);
    };
    fetchData();
  }, [fetchUrl]);

  const slideLeft = () => {
    const slider = document.getElementById('slider' + rowId);
    if (slider) slider.scrollLeft = slider.scrollLeft - 500;
  };

  const slideRight = () => {
    const slider = document.getElementById('slider' + rowId);
    if (slider) slider.scrollLeft = slider.scrollLeft + 500;
  };

  return (
    <div className="mb-8 px-4 md:px-8 relative group">
      <h2 className="text-xl md:text-2xl font-semibold text-white mb-4 hover:text-[#e50914] transition-colors cursor-pointer inline-block">
        {title}
      </h2>
      
      <div className="relative flex items-center group">
        <ChevronLeft 
          className="absolute left-0 z-10 w-10 h-10 bg-black/50 hover:bg-white/20 rounded-full p-2 cursor-pointer hidden group-hover:block transition-all text-white" 
          onClick={slideLeft}
        />
        
        <div 
          id={'slider' + rowId}
          className="w-full h-full overflow-x-scroll whitespace-nowrap scroll-smooth no-scrollbar flex gap-2 md:gap-4 py-4"
        >
          {movies.map((movie) => (
            ((isLargeRow && movie.poster_path) || (!isLargeRow && movie.backdrop_path)) && (
              <MovieCard key={movie.id} movie={movie} isLarge={isLargeRow} />
            )
          ))}
        </div>

        <ChevronRight 
          className="absolute right-0 z-10 w-10 h-10 bg-black/50 hover:bg-white/20 rounded-full p-2 cursor-pointer hidden group-hover:block transition-all text-white" 
          onClick={slideRight}
        />
      </div>
    </div>
  );
};

export default Row;