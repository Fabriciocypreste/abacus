
export interface Movie {
  id: string;
  category: string;
  title: string;
  logoUrl: string;
  streamUrl:string;
  year: number;
}

export interface MyListItem {
  movie: Movie;
  addedAt: number;
}

export interface Category {
  title: string;
  movies: Movie[];
}

// TMDb API Types
export interface TmdbSearchResult {
    id: number;
    media_type: 'movie' | 'tv';
    name?: string; // For TV
    title?: string; // For Movie
    poster_path: string | null;
    backdrop_path: string | null;
}

export interface TmdbVideo {
    key: string;
    site: 'YouTube';
    type: 'Trailer' | 'Teaser' | 'Clip' | 'Featurette';
    official: boolean;
}

export interface TmdbGenre {
    id: number;
    name: string;
}

export interface TmdbBaseDetails {
    id: number;
    overview: string;
    backdrop_path: string | null;
    poster_path: string | null;
    vote_average: number;
    genres: TmdbGenre[];
}

export interface TmdbMovieDetails extends TmdbBaseDetails {
    title: string;
    release_date: string;
}

export interface TmdbTvDetails extends TmdbBaseDetails {
    name: string;
    first_air_date: string;
    number_of_seasons: number;
    number_of_episodes: number;
}

export type TmdbDetails = TmdbMovieDetails | TmdbTvDetails;
