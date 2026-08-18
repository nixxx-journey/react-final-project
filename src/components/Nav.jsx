import React from "react";
import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="nav">
      <h1 className="nav__logo">NixFlix</h1>

      <div className="nav__links">
        <Link to="/">Home</Link>
        <Link to="/search">Movies</Link>
      </div>
    </nav>
  );
}