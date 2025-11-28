import { useQuery } from '@tanstack/react-query';
import { getMovieDetails } from '../utils/api';

export const useMovieDetails = (imdbID) => {
  return useQuery({
    queryKey: ['movie', imdbID],
    queryFn: () => getMovieDetails(imdbID),
    enabled: !!imdbID,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });
};