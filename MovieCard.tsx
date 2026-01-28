import React from 'react';
import { Movie } from './types';
import { getImageUrl } from './api';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';

interface Props {
  movie: Movie;
  isLarge?: boolean;
}

const MovieCard: React.FC<Props> = ({ movie, isLarge = false }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    const type = movie.media_type === 'tv' || movie.name ? 'tv' : 'movie';
    navigate(`/watch/${type}/${movie.id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className={`relative flex-shrink-0 cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10 group ${
        isLarge ? 'w-48 h-72' : 'w-40 h-60'
      }`}
    >
      <img
        src={getImageUrl(isLarge ? movie.poster_path : movie.backdrop_path || movie.poster_path, isLarge ? 'w500' : 'w500')}
        alt={movie.title || movie.name}
        className="rounded-md object-cover w-full h-full"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md flex items-center justify-center">
         <Play className="text-white fill-white w-12 h-12" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-md">
        <p className="text-xs font-bold text-white truncate text-center">
          {movie.title || movie.name}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;