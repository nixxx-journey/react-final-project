import React from "react";

export default function MovieDetailsSkeleton() {
  return (
    <div className="movie-details">
      <div className="movie-details-skeleton__poster"></div>

      <div className="movie-details-skeleton__info">
        <div className="movie-details-skeleton__title"></div>

        <div className="movie-details-skeleton__meta">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="movie-details-skeleton__line"></div>
        <div className="movie-details-skeleton__rating"></div>

        <div className="movie-details-skeleton__heading"></div>

        <div className="movie-details-skeleton__text"></div>
        <div className="movie-details-skeleton__text"></div>
        <div className="movie-details-skeleton__text short"></div>

        <div className="movie-details-skeleton__heading"></div>

        <div className="movie-details-skeleton__text"></div>
        <div className="movie-details-skeleton__text"></div>
      </div>
    </div>
  );
}