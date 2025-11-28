import { useState, useEffect } from 'react';
import { getFavorites, addToFavorites, removeFromFavorites, isFavorite } from '../utils/localStorage';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  const addFavorite = (movie) => {
    const updatedFavorites = addToFavorites(movie);
    setFavorites(updatedFavorites);
  };

  const removeFavorite = (imdbID) => {
    const updatedFavorites = removeFromFavorites(imdbID);
    setFavorites(updatedFavorites);
  };

  const checkIsFavorite = (imdbID) => {
    return isFavorite(imdbID);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite: checkIsFavorite,
  };
};