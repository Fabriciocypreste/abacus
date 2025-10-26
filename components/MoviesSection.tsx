import React, { useState, useMemo } from 'react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface MoviesSectionProps {
  title: string;
  movies: Movie[];
  myListIds: Set<string>;
  onShowInfo: (movie: Movie) => void;
  onAddToList: (movie: Movie) => void;
  onRemoveFromList: (movie: Movie) => void;
  isSearch?: boolean;
}

type SortOption = 'latest' | 'alphabetical-asc' | 'alphabetical-desc';

const MoviesSection: React.FC<MoviesSectionProps> = ({ title, movies, myListIds, onShowInfo, onAddToList, onRemoveFromList, isSearch = false }) => {
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [sortOption, setSortOption] = useState<SortOption>('latest');
  const [selectedYear, setSelectedYear] = useState<number | 'All'>('All');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  const uniqueGenres = useMemo(() => {
    const genres = new Set(movies.map(m => m.category));
    return ['All', ...Array.from(genres).sort()];
  }, [movies]);

  const uniqueYears = useMemo(() => {
    const years = new Set(movies.map(m => m.year));
    return ['All', ...Array.from(years).sort((a,b) => b-a)] as (number | 'All')[];
  }, [movies]);


  const filteredAndSortedMovies = useMemo(() => {
    let processedMovies = [...movies];

    if (selectedGenre !== 'All') {
      processedMovies = processedMovies.filter(m => m.category === selectedGenre);
    }
    
    if (selectedYear !== 'All') {
      processedMovies = processedMovies.filter(m => m.year === selectedYear);
    }

    switch (sortOption) {
        case 'alphabetical-asc':
            processedMovies.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'alphabetical-desc':
             processedMovies.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case 'latest':
        default:
            processedMovies.sort((a, b) => b.year - a.year);
            break;
    }
    
    if(sortOption.startsWith('alphabetical')) {
        processedMovies.sort((a, b) => {
            const comparison = a.title.localeCompare(b.title);
            return sortOrder === 'asc' ? comparison : -comparison;
        });
    }


    return processedMovies;
  }, [movies, selectedGenre, selectedYear, sortOption, sortOrder]);
  
  const handleSortByTitle = () => {
      if (sortOption.startsWith('alphabetical')) {
          setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
      } else {
          setSortOption('alphabetical-asc');
          setSortOrder('asc');
      }
  }

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6">{title}</h1>

      {!isSearch && (
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-8">
            <div className="flex-grow flex items-center space-x-2 overflow-x-auto scrollbar-hide">
                 {uniqueGenres.slice(0, 8).map(genre => (
                    <button
                        key={genre}
                        onClick={() => setSelectedGenre(genre)}
                        className={`px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-colors ${selectedGenre === genre ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                    >
                        {genre}
                    </button>
                ))}
            </div>
             <div className="flex items-center space-x-2 flex-shrink-0">
                <button onClick={() => setSortOption('latest')} className={`px-3 py-1.5 text-sm rounded-md ${sortOption === 'latest' ? 'bg-red-600' : 'bg-gray-800'}`}>Latest</button>
                 <select value={selectedYear} onChange={e => setSelectedYear(e.target.value === 'All' ? 'All' : Number(e.target.value))} className="bg-gray-800 text-sm rounded-md px-3 py-1.5 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500">
                    {uniqueYears.map(year => <option key={year} value={year}>{year}</option>)}
                </select>
                <button onClick={handleSortByTitle} className={`px-3 py-1.5 text-sm rounded-md flex items-center ${sortOption.startsWith('alphabetical') ? 'bg-red-600' : 'bg-gray-800'}`}>
                    A-Z 
                    {sortOption.startsWith('alphabetical') && (sortOrder === 'asc' ? '▲' : '▼')}
                </button>
            </div>
        </div>
      )}

       {filteredAndSortedMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
            {filteredAndSortedMovies.map(movie => (
              <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  isInMyList={myListIds.has(movie.id)}
                  onShowInfo={onShowInfo}
                  onAddToList={onAddToList}
                  onRemoveFromList={onRemoveFromList}
                />
            ))}
          </div>
       ) : (
        <div className="text-center py-20">
            <h2 className="text-2xl text-gray-400">Nenhum resultado encontrado.</h2>
            <p className="text-gray-500 mt-2">Tente ajustar seus filtros ou termo de busca.</p>
        </div>
       )}
    </div>
  );
};

export default MoviesSection;
