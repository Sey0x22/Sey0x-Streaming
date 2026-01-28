import React, { useEffect, useState } from 'react';
import { fetchMovies, getImageUrl } from './api';
import requests from './api';
import { Movie } from './types';
import { Play, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const results = await fetchMovies(requests.fetchTrending);
      setMovie(results[Math.floor(Math.random() * results.length)]);
    };
    fetchData();
  }, []);

  const truncate = (str: string, n: number) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  };

  const handlePlay = () => {
      if (movie) {
          const type = movie.media_type === 'tv' || movie.name ? 'tv' : 'movie';
          navigate(`/watch/${type}/${movie.id}`);
      }
  }

  if (!movie) return <div className="h-[50vh] md:h-[80vh] bg-black animate-pulse"></div>;

  return (
    <header 
      className="relative h-[60vh] md:h-[85vh] object-cover text-white"
      style={{
        backgroundImage: `url("${getImageUrl(movie.backdrop_path, 'original')}")`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#141414]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

      <div className="absolute top-[30%] md:top-[40%] p-4 md:p-8 w-full md:max-w-2xl space-y-4">
        <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
          {movie.title || movie.name}
        </h1>
        
        <div className="flex gap-4">
          <button 
            onClick={handlePlay}
            className="flex items-center gap-2 px-6 py-2 bg-white text-black font-bold rounded hover:bg-white/80 transition"
          >
            <Play className="fill-black w-5 h-5" /> Lecture
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-[gray]/70 text-white font-bold rounded hover:bg-[gray]/50 transition">
            <Info className="w-5 h-5" /> Plus d'infos
          </button>
        </div>

        <p className="text-sm md:text-lg max-w-lg drop-shadow-md text-gray-200">
          {truncate(movie.overview, 150)}
        </p>
      </div>
      
      {/* Fade into bottom content */}
      <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-[#141414] to-transparent" />
    </header>
  );
};

export default Hero;