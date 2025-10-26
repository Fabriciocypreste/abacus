
import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onShowInfo: (movie: Movie) => void;
  isInMyList: boolean;
  onAddToList: (movie: Movie) => void;
  onRemoveFromList: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onShowInfo }) => {
  // Random data for display purposes
  const rating = React.useMemo(() => (Math.random() * 4 + 6).toFixed(1), [movie.id]);
  const type = React.useMemo(() => (movie.category.toLowerCase().includes('series') ? 'Series' : 'Movie'), [movie.category]);

  return (
    <div
      onClick={() => onShowInfo(movie)}
      className="flex-shrink-0 w-44 md:w-48 space-y-3 cursor-pointer group"
    >
      <div className="relative rounded-2xl overflow-hidden aspect-[2/3] shadow-lg">
        <img
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
          src={movie.logoUrl}
          alt={movie.title}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.onerror = null; 
            target.src = `https://picsum.photos/seed/${movie.id}/200/300`;
          }}
        />
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
          <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
          <span>{rating}</span>
        </div>
      </div>
      <div className="px-1">
        <h3 className="text-white text-base font-bold truncate">{movie.title}</h3>
        <div className="flex items-center space-x-2 mt-1 text-xs text-gray-400">
          <span>{movie.year}</span>
          <span className="border border-gray-600 px-2 py-0.5 rounded-md">{type}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
