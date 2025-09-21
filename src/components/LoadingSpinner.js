// src/components/LoadingSpinner.js
import React from 'react';
import '../styles/LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', message = 'Cargando...', variant = 'default' }) => {
  const sizeClasses = {
    small: 'spinner-small',
    medium: 'spinner-medium',
    large: 'spinner-large'
  };

  const variantClasses = {
    default: 'spinner-default',
    pink: 'spinner-pink',
    blue: 'spinner-blue',
    green: 'spinner-green',
    purple: 'spinner-purple'
  };

  return (
    <div className="loading-container">
      <div className={`cyber-spinner ${sizeClasses[size]} ${variantClasses[variant]}`}>
        <div className="spinner-ring ring-1"></div>
        <div className="spinner-ring ring-2"></div>
        <div className="spinner-ring ring-3"></div>
        <div className="spinner-core">
          <div className="core-pulse"></div>
        </div>
      </div>
      
      {message && (
        <div className="loading-message">
          <span className="message-text">{message}</span>
          <div className="message-dots">
            <span className="dot dot-1">.</span>
            <span className="dot dot-2">.</span>
            <span className="dot dot-3">.</span>
          </div>
        </div>
      )}
      
      <div className="loading-scanner"></div>
    </div>
  );
};

// Componente para pantalla completa de carga
export const FullScreenLoader = ({ message = 'Inicializando sistema...' }) => {
  return (
    <div className="fullscreen-loader">
      <div className="loader-content">
        <div className="cyber-logo">
          <div className="logo-ring"></div>
          <div className="logo-text">CYBER GAMES</div>
        </div>
        
        <LoadingSpinner size="large" variant="pink" message={message} />
        
        <div className="loading-progress">
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <div className="progress-text">Conectando a la matriz...</div>
        </div>
      </div>
      
      <div className="background-effects">
        <div className="effect-line line-1"></div>
        <div className="effect-line line-2"></div>
        <div className="effect-line line-3"></div>
        <div className="effect-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Componente para skeleton loading de cards
export const GameCardSkeleton = () => {
  return (
    <div className="game-card-skeleton">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-title"></div>
        <div className="skeleton-genres">
          <div className="skeleton-genre"></div>
          <div className="skeleton-genre"></div>
          <div className="skeleton-genre"></div>
        </div>
        <div className="skeleton-platforms">
          <div className="skeleton-platform"></div>
          <div className="skeleton-platform"></div>
        </div>
        <div className="skeleton-rating"></div>
      </div>
    </div>
  );
};

// Grid de skeletons para mostrar mientras cargan los juegos
export const GameGridSkeleton = ({ count = 12 }) => {
  return (
    <div className="games-grid">
      {[...Array(count)].map((_, index) => (
        <GameCardSkeleton key={index} />
      ))}
    </div>
  );
};

export default LoadingSpinner;