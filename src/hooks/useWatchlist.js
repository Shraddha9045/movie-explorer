import { useState, useEffect } from 'react';

const getWatchlist = () => {
  try {
    const watchlist = localStorage.getItem('movieWatchlist');
    return watchlist ? JSON.parse(watchlist) : [];
  } catch (error) {
    console.error('Error getting watchlist:', error);
    return [];
  }
};

const addToWatchlist = (movie) => {
  try {
    const watchlist = getWatchlist();
    const isAlreadyInWatchlist = watchlist.some(item => item.imdbID === movie.imdbID);
    
    if (!isAlreadyInWatchlist) {
      const updatedWatchlist = [...watchlist, movie];
      localStorage.setItem('movieWatchlist', JSON.stringify(updatedWatchlist));
      return updatedWatchlist;
    }
    return watchlist;
  } catch (error) {
    console.error('Error adding to watchlist:', error);
    return getWatchlist();
  }
};

const removeFromWatchlist = (imdbID) => {
  try {
    const watchlist = getWatchlist();
    const updatedWatchlist = watchlist.filter(movie => movie.imdbID !== imdbID);
    localStorage.setItem('movieWatchlist', JSON.stringify(updatedWatchlist));
    return updatedWatchlist;
  } catch (error) {
    console.error('Error removing from watchlist:', error);
    return getWatchlist();
  }
};

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    setWatchlist(getWatchlist());
  }, []);

  const addToList = (movie) => {
    const updatedWatchlist = addToWatchlist(movie);
    setWatchlist(updatedWatchlist);
  };

  const removeFromList = (imdbID) => {
    const updatedWatchlist = removeFromWatchlist(imdbID);
    setWatchlist(updatedWatchlist);
  };

  const isInWatchlist = (imdbID) => {
    return watchlist.some(movie => movie.imdbID === imdbID);
  };

  return {
    watchlist,
    addToWatchlist: addToList,
    removeFromWatchlist: removeFromList,
    isInWatchlist,
  };
};