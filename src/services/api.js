const API_KEY = "48106777311cba4f31653e2d0b4fb6ef";
const BASE_URL = "https://api.themoviedb.org/3";

// Popular movies (optional)
export const getPopularMovies = async (page = 1) => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`);
    const data = await response.json();
    return data.results;
};

// Now Playing movies (new releases)
export const getNewMovies = async (page = 1) => {
    const response = await fetch(`${BASE_URL}/movie/now_playing?api_key=${API_KEY}&page=${page}`);
    const data = await response.json();
    return data.results;
};

// Upcoming movies
export const getUpcomingMovies = async (page = 1) => {
    const response = await fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&page=${page}`);
    const data = await response.json();
    return data.results;
};

// Search movies
export const searchMovies = async (query, page = 1) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`);
    const data = await response.json();
    return data.results;
};
