import { useEffect, useState } from 'react';
import { getNewMovies, searchMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import SearchForm from '../components/SearchForm';
import '../css/Home.css';

function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const loadMovies = async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    try {
      let newMovies = [];
      if (searchQuery === '') {
        newMovies = await getNewMovies(page);
      } else {
        newMovies = await searchMovies(searchQuery, page);
      }

      if (!newMovies || newMovies.length === 0) {
        setHasMore(false);
      } else {
        setMovies(prev => {
          const combined = [...prev, ...newMovies];
          const uniqueMovies = Array.from(new Set(combined.map(m => m.id)))
            .map(id => combined.find(m => m.id === id));
          return uniqueMovies;
        });
      }
    } catch (error) {
      console.error('Failed to load movies:', error);
    }

    setLoading(false);
  };

  // Load movies on page or searchQuery change
  useEffect(() => {
    loadMovies();
  }, [page, searchQuery]);

  const handleScroll = () => {
    if (
      window.innerHeight + window.scrollY >= document.body.offsetHeight - 500 &&
      !loading &&
      hasMore
    ) {
      setPage(prev => prev + 1);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading, hasMore]);

  // Called when user submits search
  const handleSearch = (query) => {
    setSearchQuery(query);
    setMovies([]);
    setPage(1);
    setHasMore(true);
  };

  return (
    <div className='home'>
      <SearchForm onSearch={handleSearch} />
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}

        {loading && <p className="loading-text">Loading more movies...</p>}
        {!hasMore && <p className="loading-text">No more movies to load.</p>}
      </div>
    </div>
  );
}

export default Home;
