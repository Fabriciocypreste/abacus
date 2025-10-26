import React from 'react';
import { Category, Movie } from '../types';
import MovieCard from './MovieCard';

interface CategoryCarouselProps {
  category: Category;
  myListIds: Set<string>;
  onShowInfo: (movie: Movie) => void;
  onAddToList: (movie: Movie) => void;
  onRemoveFromList: (movie: Movie) => void;
}

const CategoryCarousel: React.FC<CategoryCarouselProps> = ({ category, myListIds, onShowInfo, onAddToList, onRemoveFromList }) => {
  return (
    <section>
      <h2 className="text-2xl font-semibold text-white mb-4">{category.title}</h2>
      <div className="relative">
        <div className="flex space-x-4 md:space-x-6 overflow-x-auto scrollbar-hide pb-4 -mb-4">
          {category.movies.slice(0, 15).map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              isInMyList={myListIds.has(movie.id)}
              onShowInfo={onShowInfo}
              onAddToList={onAddToList}
              onRemoveFromList={onRemoveFromList}
            />
          ))}
           <div className="flex-shrink-0 w-1"></div>
        </div>
      </div>
    </section>
  );
};

export default CategoryCarousel;