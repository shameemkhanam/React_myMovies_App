import React from "react";

const MovieCard = ({movie}) => {
  if (!movie) return null; // or show a loading/error placeholder
  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg group transform transition-transform duration-300 hover:scale-90 hover:-translate-y-1 hover:shadow-2xl">
      {/* Poster Image */}
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/400x600?text=No+Image'}
        alt={movie.Title}
        className="w-full h-full object-cover"
      />

      {/* Year Badge */}
      <div className="absolute top-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
        {movie.Year}
      </div>

      {/* Bottom Overlay */}
      <div className="absolute bottom-0 w-full text-white p-3 transition-all duration-300 bg-black/70 group-hover:bg-black/90">
        <p className="text-sm uppercase text-gray-300 tracking-wide">
          {movie.Type}
        </p>
        <h2 className="text-sm font-bold leading-tight mt-1">
          {movie.Title}
        </h2>
      </div>
    </div>
  );
}

export default MovieCard;
