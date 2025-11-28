import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import { useWatchlist } from '../hooks/useWatchlist';
import LazyImage from './LazyImage';

const MovieCard = ({ movie }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const isMovieFavorite = isFavorite(movie.imdbID);
  const isMovieInWatchlist = isInWatchlist(movie.imdbID);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isMovieFavorite) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
  };

  const handleWatchlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isMovieInWatchlist) {
      removeFromWatchlist(movie.imdbID);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in group">
      <Link to={`/movie/${movie.imdbID}`} className="block">
        <div className="relative">
          <LazyImage
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2 flex space-x-2">
            <button
              onClick={handleFavoriteClick}
              className="p-2 bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200 shadow-lg"
              title={isMovieFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg
                className={`w-4 h-4 ${isMovieFavorite ? 'text-red-500 fill-current' : 'text-gray-400 dark:text-gray-300'}`}
                fill={isMovieFavorite ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
            <button
              onClick={handleWatchlistClick}
              className="p-2 bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200 shadow-lg"
              title={isMovieInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
            >
              <svg
                className={`w-4 h-4 ${isMovieInWatchlist ? 'text-blue-500 fill-current' : 'text-gray-400 dark:text-gray-300'}`}
                fill={isMovieInWatchlist ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
            </button>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
            {movie.Title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm">{movie.Year}</p>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;