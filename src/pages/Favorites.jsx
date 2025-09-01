import { useState } from "react";
import SearchForm from "../components/SearchForm";
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import '../css/Favorites.css'

function Favorites() {
  const { favorites } = useMovieContext();
  const [filteredFavorites, setFilteredFavorites] = useState(favorites);

  // Update filtered list whenever favorites change
  useState(() => {
    setFilteredFavorites(favorites);
  }, [favorites]);

  // Search handler
  const handleSearch = (query) => {
    if (!query) {
      setFilteredFavorites(favorites); // show all if query is empty
    } else {
      const filtered = favorites.filter((movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredFavorites(filtered);
    }
  };

  return (
    <div className="favorites">
      <h2>Your Favorites</h2>
      <SearchForm onSearch={handleSearch} />

      {filteredFavorites.length > 0 ? (
        <div className="favorites-movies-grid">
          {filteredFavorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      ) : (
        <div className="favorites-empty">
          <h2>No Favorite Movies Found</h2>
          <p>
            Start adding movies to your favorites or try a different search!
          </p>
        </div>
      )}
    </div>
  );
}

export default Favorites;
