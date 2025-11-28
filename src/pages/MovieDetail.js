import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMovieDetails } from '../hooks/useMovieDetails';
import { useFavorites } from '../hooks/useFavorites';
import { useWatchlist } from '../hooks/useWatchlist';
import LoadingSpinner from '../components/LoadingSpinner';
import LazyImage from '../components/LazyImage';

const MovieDetail = () => {
  const { id } = useParams();
  const { data: movie, isLoading, error, isError } = useMovieDetails(id);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const isMovieFavorite = movie ? isFavorite(movie.imdbID) : false;
  const isMovieInWatchlist = movie ? isInWatchlist(movie.imdbID) : false;

  const handleFavoriteClick = () => {
    if (isMovieFavorite) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster,
      });
    }
  };
  
  const handleWatchlistClick = () => {
    if (isMovieInWatchlist) {
      removeFromWatchlist(movie.imdbID);
    } else {
      addToWatchlist({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster,
      });
    }
  };

  if (isLoading) return <LoadingSpinner />;

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h3 className="text-lg font-medium text-red-800 mb-2">Error loading movie</h3>
          <p className="text-red-600 mb-4">{error?.message || 'Something went wrong'}</p>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (!movie || movie.Response === 'False') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Movie not found</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mb-6 animate-slide-up">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Search
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden animate-fade-in">
          <div className="md:flex">
            <div className="md:w-1/3">
              <LazyImage
                src={movie.Poster}
                alt={movie.Title}
                className="w-full h-96 md:h-full object-cover"
                fallback="/api/placeholder/400/600"
              />
            </div>
            
            <div className="md:w-2/3 p-8">
              <div className="flex justify-between items-start mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{movie.Title}</h1>
                <div className="flex space-x-2">
                  <button
                    onClick={handleFavoriteClick}
                    className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                    title={isMovieFavorite ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <svg
                      className={`w-6 h-6 ${isMovieFavorite ? 'text-red-500 fill-current' : 'text-gray-400 dark:text-gray-300'}`}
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
                    className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                    title={isMovieInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
                  >
                    <svg
                      className={`w-6 h-6 ${isMovieInWatchlist ? 'text-blue-500 fill-current' : 'text-gray-400 dark:text-gray-300'}`}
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
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Year</span>
                  <p className="text-lg text-gray-900 dark:text-white font-semibold">{movie.Year}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Runtime</span>
                  <p className="text-lg text-gray-900 dark:text-white font-semibold">{movie.Runtime}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Genre</span>
                  <p className="text-lg text-gray-900 dark:text-white font-semibold">{movie.Genre}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Director</span>
                  <p className="text-lg text-gray-900 dark:text-white font-semibold">{movie.Director}</p>
                </div>
              </div>

              {movie.imdbRating !== 'N/A' && (
                <div className="mb-8 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">IMDb Rating</span>
                  <div className="flex items-center mt-2">
                    <span className="text-3xl font-bold text-yellow-500">{movie.imdbRating}</span>
                    <span className="text-gray-500 dark:text-gray-400 ml-1 text-lg">/10</span>
                    <div className="flex ml-4">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-6 h-6 ${
                            i < Math.floor(movie.imdbRating / 2) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Cast</span>
                <p className="text-lg text-gray-900 dark:text-white mt-2 leading-relaxed">{movie.Actors}</p>
              </div>

              <div className="mb-6">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Plot</span>
                <p className="text-gray-700 dark:text-gray-300 mt-2 leading-relaxed text-lg">{movie.Plot}</p>
              </div>

              <div className="flex space-x-4">
                <a
                  href={`https://www.imdb.com/title/${movie.imdbID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10zM12 6.5a1 1 0 00-1 1v3a1 1 0 001 1h3a1 1 0 000-2h-2V7.5a1 1 0 00-1-1z"/>
                  </svg>
                  View on IMDb
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;