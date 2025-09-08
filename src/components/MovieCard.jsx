import React from 'react'

const MovieCard = ({movie}) => {
  const {
    title,
    vote_average,
    poster_path,
    release_date,
    original_language
  } = movie;

  const imageUrl = poster_path 
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : './no-movie.png';

  return (
    <div className="movie-card">
      <img 
        src={imageUrl}
        alt={title}
        style={{width: '200px', height: '300px', objectFit: 'cover'}}
        onError={(e) => {
          e.target.src = './no-movie.png';
        }}
      />
      <div className="movie-info">
        <h3>{title}</h3>
        <p>⭐ {vote_average}</p>
        <p>📅 {release_date}</p>
        <p>🌍 {original_language.toUpperCase()}</p>
      </div>
    </div>
  )
}

export default MovieCard