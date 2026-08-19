import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import Nav from "./components/Nav";
import MovieDetails from "./pages/MovieDetails";

export default function App() {
  const redirect = new URLSearchParams(window.location.search).get("redirect");

  if (redirect) {
    window.history.replaceState(
      null,
      "",
      `/react-final-project${redirect}`
    );
  }

  return (
    <Router basename="/react-final-project">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
}