import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const [imageError, setImageError] = useState(false);

  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <div className="movie">
      <Link to={`/movie/${movie.imdbID}`} className="movie__link">
        {hasPoster && !imageError ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="movie__no-poster">
            <span>No Poster</span>
          </div>
        )}

        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </Link>
    </div>
  );
}
