import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MovieDetailsSkeleton from "../components/MovieDetailsSkeleton";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=eeebfb83`)
      .then((response) => response.json())
      .then((data) => {
        setMovie(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <MovieDetailsSkeleton />;
  }

  if (!movie || movie.Response === "False") {
    return <div>Movie not found.</div>;
  }

  return (
    <>
      <button className="movie-details__back" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="movie-details">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Poster"
          }
          alt={movie.Title}
        />

        <div className="movie-details__info">
          <h1>{movie.Title}</h1>

          <div className="movie-meta">
            <span>{movie.Year}</span>
            <span>{movie.Rated}</span>
            <span>{movie.Runtime}</span>
          </div>

          <p className="movie-genre">
            <strong>Genre:</strong> {movie.Genre}
          </p>

          <p className="movie-rating">⭐ {movie.imdbRating}</p>

          <h2 className="movie-section-title">Plot</h2>
          <p className="movie-plot">{movie.Plot}</p>
          <div className="movie-credits">
            <p>
              <strong>Director:</strong> {movie.Director}
            </p>

            <p>
              <strong>Cast:</strong> {movie.Actors}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
