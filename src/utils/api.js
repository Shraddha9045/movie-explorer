import axios from 'axios';

const API_KEY = process.env.REACT_APP_OMDB_API_KEY || 'b8eab9d5'; // OMDb API key
const BASE_URL = 'https://www.omdbapi.com/';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
});

export const searchMovies = async (query, page = 1, filters = {}) => {
  const params = {
    s: query,
    page,
  };
  
  if (filters.year) params.y = filters.year;
  if (filters.type) params.type = filters.type;
  else params.type = 'movie';
  
  const response = await api.get('', { params });
  return response.data;
};

export const getMovieDetails = async (imdbID) => {
  const response = await api.get('', {
    params: {
      i: imdbID,
      plot: 'full',
    },
  });
  return response.data;
};

export default api;