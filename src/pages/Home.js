import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import SearchFilters from '../components/SearchFilters';
import MovieCard from '../components/MovieCard';
import LoadingSpinner, { MovieCardSkeleton } from '../components/LoadingSpinner';
import Pagination from '../components/Pagination';
import { useMovies } from '../hooks/useMovies';
import { useDebounce } from '../hooks/useDebounce';

const Home = () => {
  const [query, setQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ year: '', type: '' });
  const [showFilters, setShowFilters] = useState(false);
  
  const debouncedQuery = useDebounce(query, 500);
  const { data, isLoading, error, isError } = useMovies(searchQuery, currentPage, filters);

  useEffect(() => {
    if (debouncedQuery.length > 2) {
      setSearchQuery(debouncedQuery);
      setCurrentPage(1);
    } else if (debouncedQuery.length === 0) {
      setSearchQuery('');
    }
  }, [debouncedQuery]);

  const handleSearch = (newQuery) => {
    setSearchQuery(newQuery);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Discover Amazing Movies
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Search through thousands of movies and find your next favorite
          </p>
        </div>

        <SearchBar 
          query={query} 
          setQuery={setQuery} 
          onSearch={handleSearch} 
        />
        
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>
        
        {showFilters && (
          <SearchFilters filters={filters} setFilters={setFilters} />
        )}

        {isError && (
          <div className="text-center py-12 animate-fade-in">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md mx-auto">
              <h3 className="text-lg font-medium text-red-800 dark:text-red-400 mb-2">
                Oops! Something went wrong
              </h3>
              <p className="text-red-600 dark:text-red-300">
                {error?.response?.data?.Error || 'Failed to fetch movies. Please try again.'}
              </p>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, index) => (
              <MovieCardSkeleton key={index} />
            ))}
          </div>
        )}

        {data && data.Response === 'True' && (
          <>
            <div className="mb-6 animate-slide-up">
              <p className="text-gray-600 dark:text-gray-400">
                Found {data.totalResults} results for "{searchQuery}"
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {data.Search.map((movie, index) => (
                <div key={movie.imdbID} style={{ animationDelay: `${index * 0.1}s` }}>
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalResults={parseInt(data.totalResults)}
              onPageChange={handlePageChange}
            />
          </>
        )}

        {data && data.Response === 'False' && searchQuery && (
          <div className="text-center py-12 animate-fade-in">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 max-w-md mx-auto">
              <h3 className="text-lg font-medium text-yellow-800 dark:text-yellow-400 mb-2">
                No movies found
              </h3>
              <p className="text-yellow-600 dark:text-yellow-300">
                Try searching with different keywords
              </p>
            </div>
          </div>
        )}

        {!searchQuery && (
          <div className="text-center py-12 animate-fade-in">
            <div className="text-gray-500 dark:text-gray-400">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600 animate-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-lg">Start by searching for your favorite movies</p>
              <p className="text-sm mt-2 text-gray-400 dark:text-gray-500">Try searching for "Avengers", "Batman", or "Star Wars"</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;