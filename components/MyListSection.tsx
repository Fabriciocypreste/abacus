
import React, { useState, useMemo } from 'react';
import { Movie, MyListItem } from '../types';
import MovieCard from './MovieCard';

interface MyListSectionProps {
  myList: MyListItem[];
  myListIds: Set<string>;
  onShowInfo: (movie: Movie) => void;
  onAddToList: (movie: Movie) => void;
  onRemoveFromList: (movie: Movie) => void;
}

type SortOption = 'dateAdded' | 'alphabetical' | 'year';

const MyListSection: React.FC<MyListSectionProps> = ({ myList, myListIds, onShowInfo, onAddToList, onRemoveFromList }) => {
  const [sortOption, setSortOption] = useState<SortOption>('dateAdded');

  const sortedList = useMemo(() => {
    const listCopy = [...myList];
    switch (sortOption) {
      case 'alphabetical':
        return listCopy.sort((a, b) => a.movie.title.localeCompare(b.movie.title));
      case 'year':
        return listCopy.sort((a, b) => b.movie.year - a.movie.year);
      case 'dateAdded':
      default:
        return listCopy.sort((a, b) => b.addedAt - a.addedAt);
    }
  }, [myList, sortOption]);
  
  const SortButton: React.FC<{ option: SortOption, label: string }> = ({ option, label }) => (
    <button
        onClick={() => setSortOption(option)}
        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${sortOption === option ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
    >
        {label}
    </button>
  );

  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-3xl font-bold mb-4 md:mb-0">Minha Lista</h1>
        <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-400 mr-2">Ordenar por:</span>
            <SortButton option="dateAdded" label="Adicionado Recentemente"/>
            <SortButton option="alphabetical" label="A-Z"/>
            <SortButton option="year" label="Ano"/>
        </div>
      </div>
       {sortedList.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {sortedList.map(item => (
              <MovieCard 
                  key={item.movie.id} 
                  movie={item.movie} 
                  isInMyList={myListIds.has(item.movie.id)}
                  onShowInfo={onShowInfo}
                  onAddToList={onAddToList}
                  onRemoveFromList={onRemoveFromList}
                />
            ))}
          </div>
       ) : (
        <div className="text-center py-20">
            <h2 className="text-2xl text-gray-400">Sua lista está vazia.</h2>
            <p className="text-gray-500 mt-2">Adicione filmes e séries para assisti-los mais tarde.</p>
        </div>
       )}
    </div>
  );
};

export default MyListSection;
