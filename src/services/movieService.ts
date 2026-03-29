import axios, { type AxiosResponse } from 'axios';
import { type Movie } from '../types/movie';

interface FetchMoviesResponse {
    results: Movie[];
}

interface FetchMoviesParams {
    query: string;
}

const BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export const fetchMovies = async ({query}: FetchMoviesParams): Promise<Movie[]> => {
    const response: AxiosResponse<FetchMoviesResponse> = await axios.get(
    `${BASE_URL}/search/movie`,
    {
      params: {
        query,
        include_adult: false,
        language: 'en-US',
        page: 1,
      },
      headers: {
        Authorization: `Bearer ${TMDB_TOKEN}`,
      },
    }
  );

  return response.data.results;
};