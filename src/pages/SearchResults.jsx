import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import MovieSkeleton from "../components/MovieSkeleton";

export default function SearchResults() {
  const [movies, setMovies] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [sort, setSort] = useState("title-asc");
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const search = searchParams.get("q");

  const sortedMovies = [...movies].sort((a, b) => {
    if (sort === "title-asc") {
      return a.Title.localeCompare(b.Title);
    }

    if (sort === "title-desc") {
      return b.Title.localeCompare(a.Title);
    }

    if (sort === "year-newest") {
      return Number(b.Year) - Number(a.Year);
    }

    if (sort === "year-oldest") {
      return Number(a.Year) - Number(b.Year);
    }

    return 0;
  });

  const handleSearch = (event) => {
    event.preventDefault();

    if (searchInput.trim()) {
      navigate(`/search?q=${searchInput}`);
    }
  };

  useEffect(() => {
    const searchMovies = async () => {
      const searchTerm = search || "action";

      setLoading(true);

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=eeebfb83&s=${searchTerm}`,
      );

      setMovies(response.data.Search || []);
      setLoading(false);
    };

    searchMovies();
  }, [search]);

  return (
    <main className="search-results">
      <form className="movie-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
        />

        <button type="submit">Search</button>
      </form>

      <div className="movie-sort">
        <label htmlFor="sort">Sort by:</label>

        <select
          id="sort"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="title-asc">Title (A-Z)</option>
          <option value="title-desc">Title (Z-A)</option>
          <option value="year-newest">Year (Newest)</option>
          <option value="year-oldest">Year (Oldest)</option>
        </select>
      </div>

      <h2>{search ? `Search Results for "${search}"` : "Movies"}</h2>

      {loading ? (
        <div className="movies">
          {Array.from({ length: 8 }).map((_, index) => (
            <MovieSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div className="movies">
          {sortedMovies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
      <div className="movies">
        {sortedMovies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </main>
  );
}
