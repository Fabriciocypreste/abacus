import React from 'react';
import { Movie, TmdbDetails } from '../types';
import { IMAGE_BASE_URL } from '../services/tmdbService';

interface HeroProps {
  movie: Movie;
  tmdbData: TmdbDetails | null;
  onPlay: () => void;
  onShowTrailer: () => void;
  onAddToList: () => void;
  isInMyList: boolean;
}

const Hero: React.FC<HeroProps> = ({ movie, tmdbData, onPlay, onShowTrailer }) => {
  const title = tmdbData ? ('title' in tmdbData ? tmdbData.title : tmdbData.name) : movie.title;
  const description = tmdbData?.overview || 'Descrição do filme não disponível. Aproveite a emoção de assistir a este título da nossa vasta coleção.';
  const backdropUrl = tmdbData?.backdrop_path 
    ? `${IMAGE_BASE_URL}original${tmdbData.backdrop_path}` 
    : "https://m.media-amazon.com/images/I/31Kr2UxxIjL._AC_SL1024_.jpg";

  return (
    <section className="relative flex items-center overflow-hidden min-h-[450px] md:min-h-[500px]">
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={backdropUrl} 
          alt={title} 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 w-full md:w-3/5 lg:w-1/2 p-8 md:p-12">
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight drop-shadow-lg">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-gray-300 text-base lg:text-lg drop-shadow-md line-clamp-3">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button 
            onClick={onPlay}
            className="px-8 py-3 bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white font-bold uppercase tracking-wider rounded-full hover:scale-105 transform transition-transform duration-300 shadow-lg shadow-fuchsia-600/30"
          >
            Assistir Agora
          </button>
          <button 
            onClick={onShowTrailer}
            className="px-8 py-3 bg-transparent border-2 border-purple-400 text-white font-bold uppercase tracking-wider rounded-full hover:bg-purple-400/20 hover:border-purple-300 transition-colors duration-300"
          >
            Ver Trailer
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
