import "../css/Favourites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favourites() {
  const { favorites } = useMovieContext();

  if (favorites){
    return (
      <div className="favourites">
        <h2>Your Favourites</h2>
      <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
        </div>
    );
  }

  return (
    <div className="favourites-empty">
      <h2>No Favourite Movies Yet</h2>
      <p>
        Start adding movies to your favourites and they will appear here soon
      </p>
    </div>
  );
}

export default Favourites;
