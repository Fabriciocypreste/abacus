import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchAndParseMovies } from './services/iptvService';
import { Movie, Category, MyListItem, TmdbDetails } from './types';
import { searchContent, getContentDetails } from './services/tmdbService';
import LoadingSpinner from './components/LoadingSpinner';
import Player from './components/Player';
import Hero from './components/Hero';
import CategoryCarousel from './components/CategoryCarousel';
import InfoPanel from './components/InfoPanel';
import MyListSection from './components/MyListSection';
import Sidebar from './components/Sidebar';
import MoviesSection from './components/MoviesSection';
import TrailerModal from './components/TrailerModal';
import AdminPage from './components/AdminPage';
import EPGPage from './components/EPGPage';
// ApiKeyModal import is removed as it's no longer used.

const MY_LIST_STORAGE_KEY = 'reactflix-my-list-v2';

type View = 'home' | 'categories' | 'myList' | 'admin' | 'channels';

const App: React.FC = () => {
  const [allMovies, setAllMovies] = useState<Movie[]>([]);
  const [allChannels, setAllChannels] = useState<Movie[]>([]);
  const [myList, setMyList] = useState<MyListItem[]>(() => {
    try {
      const savedList = localStorage.getItem(MY_LIST_STORAGE_KEY);
      return savedList ? JSON.parse(savedList) : [];
    } catch (error) {
      console.error("Could not parse My List from localStorage", error);
      return [];
    }
  });
  
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [view, setView] = useState<View>('home');
  const [searchTerm, setSearchTerm] = useState('');

  const [showTrailerModal, setShowTrailerModal] = useState<boolean>(false);
  const [trailerMovie, setTrailerMovie] = useState<Movie | null>(null);

  const [featuredMovieData, setFeaturedMovieData] = useState<TmdbDetails | null>(null);
  const [selectedMovieData, setSelectedMovieData] = useState<TmdbDetails | null>(null);
  const [isFetchingTmdb, setIsFetchingTmdb] = useState(false);


  useEffect(() => {
    try {
      localStorage.setItem(MY_LIST_STORAGE_KEY, JSON.stringify(myList));
    } catch (error) {
      console.error("Could not save My List to localStorage", error);
    }
  }, [myList]);

  const loadContent = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let allContent = await fetchAndParseMovies();
      
      if (allContent.length === 0) {
        throw new Error("No movies found in the list.");
      }

      allContent = allContent.map(movie => ({
        ...movie,
        year: new Date().getFullYear() - Math.floor(parseInt(movie.id, 10) % 15)
      }));

      const channels: Movie[] = [];
      const movies: Movie[] = [];

      allContent.forEach(item => {
        const upperCategory = item.category.toUpperCase();
        if (upperCategory.startsWith('CANAIS') || upperCategory.startsWith('TV')) {
          channels.push(item);
        } else {
          movies.push(item);
        }
      });

      setAllMovies(movies);
      setAllChannels(channels);

      if (movies.length > 0) {
        const randomIndex = Math.floor(Math.random() * movies.length);
        setFeaturedMovie(movies[randomIndex]);
      } else if (channels.length > 0) {
        const randomIndex = Math.floor(Math.random() * channels.length);
        setFeaturedMovie(channels[randomIndex]);
      }

    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  useEffect(() => {
    if (allMovies.length > 0) {
        const categoryMap = new Map<string, Movie[]>();
        allMovies.forEach((movie) => {
          const categoryMovies = categoryMap.get(movie.category) || [];
          categoryMovies.push(movie);
          categoryMap.set(movie.category, categoryMovies);
        });

        const groupedCategories: Category[] = Array.from(categoryMap.entries()).map(([title, movies]) => ({
          title,
          movies,
        }));
        
        setCategories(groupedCategories);
    }
  }, [allMovies]);
  
  // Fetch TMDb data for the featured movie
  useEffect(() => {
    if (featuredMovie) {
      const fetchTmdbData = async () => {
        try {
          const searchResult = await searchContent(featuredMovie.title);
          if (searchResult) {
            const details = await getContentDetails(searchResult.id, searchResult.media_type);
            setFeaturedMovieData(details);
          } else {
            setFeaturedMovieData(null);
          }
        } catch (error) {
          console.error("Failed to fetch TMDb data for featured movie:", error);
          setFeaturedMovieData(null);
        }
      };
      fetchTmdbData();
    }
  }, [featuredMovie]);

  // Fetch TMDb data for the selected movie (for the info panel)
  useEffect(() => {
    if (selectedMovie) {
        const fetchTmdbData = async () => {
            setIsFetchingTmdb(true);
            setSelectedMovieData(null); // Clear previous data
            try {
                const searchResult = await searchContent(selectedMovie.title);
                if (searchResult) {
                    const details = await getContentDetails(searchResult.id, searchResult.media_type);
                    setSelectedMovieData(details);
                }
            } catch (error) {
                console.error("Failed to fetch TMDb data for selected movie:", error);
            } finally {
                setIsFetchingTmdb(false);
            }
        };
        fetchTmdbData();
    }
  }, [selectedMovie]);

  const handleAddToMyList = useCallback((movie: Movie) => {
    if (!myList.some(item => item.movie.id === movie.id)) {
      setMyList(prevList => [...prevList, { movie, addedAt: Date.now() }]);
    }
  }, [myList]);

  const handleRemoveFromMyList = useCallback((movie: Movie) => {
    setMyList(prevList => prevList.filter(item => item.movie.id !== movie.id));
  }, []);

  const myListIds = useMemo(() => new Set(myList.map(item => item.movie.id)), [myList]);
  
  const searchResults = useMemo(() => {
    if (!searchTerm) return [];
    const lowercasedTerm = searchTerm.toLowerCase();
    const allContent = [...allMovies, ...allChannels];
    return allContent.filter(item => 
      item.title.toLowerCase().includes(lowercasedTerm) || 
      item.category.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm, allMovies, allChannels]);
  
  const handleSetView = (newView: View) => {
    setView(newView);
    window.scrollTo(0,0);
  }

  const handlePlayMovie = (movie: Movie) => {
    setSelectedMovie(null);
    setPlayingMovie(movie);
  }

  const handleBackFromPlayer = () => {
    setPlayingMovie(null);
  };
  
  const handleShowInfo = (movie: Movie) => {
    setSelectedMovie(movie);
  }

  const handleCloseInfo = () => {
    setSelectedMovie(null);
  }
  
  const handleShowTrailer = (movie: Movie) => {
    setTrailerMovie(movie);
    setShowTrailerModal(true);
  };

  const handleCloseTrailer = () => {
    setShowTrailerModal(false);
    setTrailerMovie(null);
  };
  
  const renderContent = () => {
    if (searchTerm) {
        return <MoviesSection 
            title={`Resultados para "${searchTerm}"`}
            movies={searchResults}
            myListIds={myListIds}
            onShowInfo={handleShowInfo}
            onAddToList={handleAddToMyList}
            onRemoveFromList={handleRemoveFromMyList}
            isSearch
        />
    }
    
    switch(view) {
        case 'home':
            return (
                <>
                  {featuredMovie && (
                    <Hero 
                      movie={featuredMovie} 
                      tmdbData={featuredMovieData}
                      onPlay={() => handlePlayMovie(featuredMovie)}
                      onShowTrailer={() => handleShowTrailer(featuredMovie)}
                      onAddToList={() => handleAddToMyList(featuredMovie)}
                      isInMyList={myListIds.has(featuredMovie.id)}
                    />
                  )}
                  
                  <div className="px-4 md:px-8 mt-12 space-y-10 mb-12">
                    {myList.length > 0 && (
                       <CategoryCarousel 
                        key="my-list"
                        category={{ title: "Minha Lista", movies: myList.map(i => i.movie) }}
                        myListIds={myListIds}
                        onShowInfo={handleShowInfo}
                        onAddToList={handleAddToMyList}
                        onRemoveFromList={handleRemoveFromMyList}
                      />
                    )}
                    {categories.map((category) => (
                      <CategoryCarousel 
                        key={category.title} 
                        category={category} 
                        myListIds={myListIds}
                        onShowInfo={handleShowInfo}
                        onAddToList={handleAddToMyList}
                        onRemoveFromList={handleRemoveFromMyList}
                      />
                    ))}
                  </div>
                </>
            );
        case 'categories':
            return <MoviesSection 
                title="Filmes"
                movies={allMovies}
                myListIds={myListIds}
                onShowInfo={handleShowInfo}
                onAddToList={handleAddToMyList}
                onRemoveFromList={handleRemoveFromMyList}
            />;
        case 'myList':
            return <MyListSection
                myList={myList}
                myListIds={myListIds}
                onShowInfo={handleShowInfo}
                onAddToList={handleAddToMyList}
                onRemoveFromList={handleRemoveFromMyList}
            />;
        case 'admin':
            return <AdminPage />;
        case 'channels':
            return <EPGPage channels={allChannels} onPlayChannel={handlePlayMovie} />;
        default:
            return null;
    }
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black/80 text-white p-4 text-center">
        <h1 className="text-3xl text-red-500 font-bold mb-4">Oops! Algo deu errado.</h1>
        <p className="text-lg mb-6">{error}</p>
        <button 
          onClick={loadContent}
          className="px-6 py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition-colors"
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  if (playingMovie) {
    return (
      <Player 
        movie={playingMovie} 
        onBack={handleBackFromPlayer}
      />
    );
  }

  return (
    <div className="min-h-screen text-white flex">
       <Sidebar 
        currentView={view} 
        onSetView={handleSetView} 
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
      />
      <main className="flex-1 overflow-y-auto lg:pl-20">
            {renderContent()}
        </main>
       {selectedMovie && (
        <InfoPanel
          movie={selectedMovie}
          tmdbData={selectedMovieData}
          isFetchingTmdb={isFetchingTmdb}
          onClose={handleCloseInfo}
          onPlay={handlePlayMovie}
          isInMyList={myListIds.has(selectedMovie.id)}
          onAddToList={handleAddToMyList}
          onRemoveFromList={handleRemoveFromMyList}
        />
      )}
      {showTrailerModal && trailerMovie && (
        <TrailerModal 
            movieTitle={trailerMovie.title}
            onClose={handleCloseTrailer}
        />
      )}
    </div>
  );
};

export default App;
