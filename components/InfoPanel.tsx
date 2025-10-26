import React from 'react';
import { Movie, TmdbDetails } from '../types';
import { IMAGE_BASE_URL } from '../services/tmdbService';

interface InfoPanelProps {
  movie: Movie;
  tmdbData: TmdbDetails | null;
  isFetchingTmdb: boolean;
  onClose: () => void;
  onPlay: (movie: Movie) => void;
  isInMyList: boolean;
  onAddToList: (movie: Movie) => void;
  onRemoveFromList: (movie: Movie) => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ movie, tmdbData, isFetchingTmdb, onClose, onPlay, isInMyList, onAddToList, onRemoveFromList }) => {
  const handleMyListClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInMyList) {
      onRemoveFromList(movie);
    } else {
      onAddToList(movie);
    }
  };

  const title = tmdbData ? ('title' in tmdbData ? tmdbData.title : tmdbData.name) : movie.title;
  const backdropUrl = tmdbData?.backdrop_path ? `${IMAGE_BASE_URL}w780${tmdbData.backdrop_path}` : movie.logoUrl;
  const year = tmdbData ? new Date('release_date' in tmdbData ? tmdbData.release_date : tmdbData.first_air_date).getFullYear() || movie.year : movie.year;
  const isSeries = tmdbData ? 'name' in tmdbData : movie.category.toLowerCase().includes('series');

  return (
    <div 
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-[#181818] rounded-lg overflow-hidden shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <div className="aspect-video w-full bg-black">
             <img 
                src={backdropUrl} 
                alt={title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null; 
                  target.src = `https://picsum.photos/seed/${movie.id}/800/450`;
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent"></div>
             <div className="absolute bottom-0 left-0 p-8">
                <h2 className="text-4xl font-bold text-white drop-shadow-lg">{title}</h2>
                <div className="flex items-center space-x-4 mt-4">
                  <button 
                    onClick={() => onPlay(movie)}
                    className="px-6 py-2 bg-white text-black font-bold rounded flex items-center space-x-2 hover:bg-gray-200 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                    <span>Play</span>
                  </button>
                   <button 
                      onClick={handleMyListClick}
                      className="w-10 h-10 rounded-full border-2 border-gray-400/50 flex items-center justify-center text-gray-300 hover:border-white hover:text-white transition-colors"
                      aria-label={isInMyList ? 'Remove from My List' : 'Add to My List'}
                    >
                      {isInMyList ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      )}
                    </button>
                </div>
             </div>
          </div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white bg-black/70 rounded-full p-1.5 hover:bg-white hover:text-black transition-colors duration-200"
            aria-label="Close panel"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto scrollbar-hide">
          {isFetchingTmdb && <div className="flex justify-center items-center h-40"><div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div></div>}
          
          {tmdbData && !isFetchingTmdb && (
              <>
                <div className="flex items-center space-x-4 text-sm text-gray-400 mt-2">
                  <span className="text-green-400 font-semibold">{Math.round(tmdbData.vote_average * 10)}% Relevante</span>
                  <span>{year}</span>
                  {isSeries && <span>{'number_of_seasons' in tmdbData && `${tmdbData.number_of_seasons} Temporada(s)`}</span>}
                  <span className="border border-gray-500 text-gray-300 px-1 text-xs rounded-sm">HD</span>
                </div>

                <p className="mt-4 text-base max-w-3xl">{tmdbData.overview || "Sem sinopse disponível."}</p>
                
                <p className="mt-6 text-sm text-gray-400">
                  <span className="text-gray-500">Gêneros: </span>{tmdbData.genres.map(g => g.name).join(', ')}
                </p>
              </>
          )}

          {!tmdbData && !isFetchingTmdb && (
            <p className="text-gray-400 mt-4">Não foi possível carregar informações detalhadas para este título.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;
