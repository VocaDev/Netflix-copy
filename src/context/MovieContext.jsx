import { createContext, useState, useEffect, useContext } from "react";
import { getPopularMovies, searchMovies as searchMoviesAPI } from "../services/api";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [movies, setMovies] = useState([]); // movies to display on Home
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedFavs = localStorage.getItem("favorites");
    if (storedFavs) setFavorites(JSON.parse(storedFavs));

    // load popular movies initially
    fetchPopular();
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => {
    setFavorites((prev) => [...prev, movie]);
  };

  const removeFromFavorites = (movieId) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isFavorite = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };

  const fetchPopular = async () => {
    setLoading(true);
    const popular = await getPopularMovies();
    setMovies(popular);
    setLoading(false);
  };

  const searchMovies = async (query) => {
    if (!query) return fetchPopular(); // fallback to popular if empty
    setLoading(true);
    const results = await searchMoviesAPI(query);
    setMovies(results);
    setLoading(false);
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    movies,
    searchMovies,
    loading,
  };

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};
