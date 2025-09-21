// src/components/GameCard.js
import React from 'react';
import '../styles/GameCard.css';

const GameCard = ({ game, onClick, isFavorite, onToggleFavorite }) => {
  const formatRating = (rating) => {
    return rating ? rating.toFixed(1) : 'N/A';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'TBA';
    const date = new Date(dateString);
    return date.getFullYear();
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'var(--cyber-green)';
    if (rating >= 4.0) return 'var(--cyber-blue)';
    if (rating >= 3.5) return 'var(--cyber-yellow)';
    if (rating >= 3.0) return 'var(--cyber-orange)';
    return 'var(--cyber-pink)';
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation(); // Evitar que se abra el detalle del juego
    onToggleFavorite(game);
  };

  return (
    <div
      className="game-card animate-slide-in"
      onClick={() => onClick(game)}
    >
      <div className="game-card-image-container">
        <img
          src={game.background_image || '/placeholder-game.jpg'}
          alt={game.name}
          className="game-card-image"
          loading="lazy"
        />
        <div className="game-card-overlay">
          <div className="game-card-rating" style={{ color: getRatingColor(game.rating) }}>
            ★ {formatRating(game.rating)}
          </div>
          <div className="game-card-year">
            {formatDate(game.released)}
          </div>
        </div>

        {/* Botón de favoritos */}
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>

      <div className="game-card-content">
        <h3 className="game-card-title glow-text">
          {game.name}
        </h3>

        <div className="game-card-genres">
          {game.genres?.slice(0, 3).map((genre) => (
            <span key={genre.id} className="genre-tag">
              {genre.name}
            </span>
          ))}
        </div>

        <div className="game-card-platforms">
          {game.platforms?.slice(0, 4).map((platform) => (
            <span key={platform.platform.id} className="platform-tag">
              {platform.platform.name}
            </span>
          ))}
          {game.platforms?.length > 4 && (
            <span className="platform-tag more">
              +{game.platforms.length - 4}
            </span>
          )}
        </div>

        {game.metacritic && (
          <div className="game-card-metacritic">
            <span className="metacritic-label">Metacritic:</span>
            <span
              className="metacritic-score"
              style={{
                color: game.metacritic >= 80 ? 'var(--cyber-green)' :
                       game.metacritic >= 60 ? 'var(--cyber-yellow)' :
                       'var(--cyber-orange)'
              }}
            >
              {game.metacritic}
            </span>
          </div>
        )}

        <div className="game-card-footer">
          <span className="click-hint">Click para ver detalles</span>
        </div>
      </div>
    </div>
  );
};

export default GameCard;