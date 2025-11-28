import { useQuery } from '@tanstack/react-query';
import { searchMovies } from '../utils/api';

export const useMovies = (query, page = 1, filters = {}) => {
  return useQuery({
    queryKey: ['movies', query, page, filters],
    queryFn: () => searchMovies(query, page, filters),
    enabled: !!query && query.length > 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};