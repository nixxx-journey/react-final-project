import React from "react";

export default function MovieSkeleton() {
  return (
    <div className="movie-skeleton">
      <div className="movie-skeleton__poster"></div>
      <div className="movie-skeleton__title"></div>
      <div className="movie-skeleton__year"></div>
    </div>
  );
}