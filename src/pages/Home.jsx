import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import MovieSkeleton from "../components/MovieSkeleton";

export default function Home() {
  const [search, setSearch] = useState("");
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const navigate = useNavigate();

  const searchMovies = (event) => {
    event.preventDefault();

    if (search.trim()) {
      navigate(`/search?q=${search}`);
    }
  };

  useEffect(() => {
    const getFeaturedMovies = async () => {
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=eeebfb83&s=2026`,
      );

      setFeaturedMovies(response.data.Search || []);
    };

    getFeaturedMovies();
  }, []);

  return (
    <main className="home">
      <header className="home__header">
        <h2>Welcome to NixFlix</h2>
        <p>Find your next movie.</p>

        <form onSubmit={searchMovies}>
          <input
            type="text"
            placeholder="Search for a movie..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">Search</button>
        </form>
      </header>
      <section className="featured">
        <h2>Featured Movies</h2>

        <div className="movies">
          {featuredMovies.length === 0
            ? Array.from({ length: 8 }).map((_, index) => (
                <MovieSkeleton key={index} />
              ))
            : featuredMovies.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
        </div>
      </section>
    </main>
  );
}
