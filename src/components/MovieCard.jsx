import '../css/MovieCard.css';
import { useMovieContext } from '../context/MovieContext';

function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id);

  // Toggle favorite on heart click
  function onFavoriteClick(e) {
    e.preventDefault();
    if (favorite) removeFromFavorites(movie.id);
    else addToFavorites(movie);
  }

  // Convert movie title into URL-friendly slug
  function slugifyTitle(title) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')   // remove special characters
      .trim()
      .replace(/\s+/g, '-');          // replace spaces with dashes
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button 
            className={`favorite-btn ${favorite ? "active" : ""}`} 
            onClick={onFavoriteClick}
          >
            {favorite ? "❤️" : "🤍"}
          </button>
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split('-')[0]}</p>

        <a
          href={`https://theflixertv.to/search/${slugifyTitle(movie.title)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="watch-btn">Watch on TheFlixerTV</button>
        </a>
      </div>
    </div>
  );
}

export default MovieCard;
