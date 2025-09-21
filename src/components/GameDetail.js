// src/components/GameDetail.js
import React, { useState, useEffect } from 'react';
import { gameService } from '../services/gameService';
import '../styles/GameDetail.css';

const GameDetail = ({ game, isOpen, onClose }) => {
  const [gameDetails, setGameDetails] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  useEffect(() => {
    if (isOpen && game) {
      loadGameDetails();
    }
  }, [isOpen, game]);

  useEffect(() => {
    // Cerrar modal con ESC
    const handleEsc = (event) => {
      if (event.keyCode === 27) {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const loadGameDetails = async () => {
    if (!game?.id) return;
    
    try {
      setLoading(true);
      const [details, screenshotsData, videosData] = await Promise.all([
        gameService.getGameDetails(game.id),
        gameService.getGameScreenshots(game.id),
        gameService.getGameVideos(game.id)
      ]);
      
      setGameDetails(details);
      setScreenshots(screenshotsData.results || []);
      setVideos(videosData.results || []);
      setCurrentMediaIndex(0);
    } catch (error) {
      console.error('Error loading game details:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'TBA';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatPlaytime = (hours) => {
    if (!hours) return 'No disponible';
    return `${hours} horas promedio`;
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'var(--cyber-green)';
    if (rating >= 4.0) return 'var(--cyber-blue)';
    if (rating >= 3.5) return 'var(--cyber-yellow)';
    if (rating >= 3.0) return 'var(--cyber-orange)';
    return 'var(--cyber-pink)';
  };

  const getMetacriticColor = (score) => {
    if (score >= 80) return 'var(--cyber-green)';
    if (score >= 60) return 'var(--cyber-yellow)';
    return 'var(--cyber-orange)';
  };

  const allMedia = [
    ...(videos.map(video => ({ type: 'video', ...video }))),
    ...(screenshots.map(screenshot => ({ type: 'image', ...screenshot })))
  ];

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => 
      prev < allMedia.length - 1 ? prev + 1 : 0
    );
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => 
      prev > 0 ? prev - 1 : allMedia.length - 1
    );
  };

  if (!isOpen || !game) return null;

  return (
    <div className="game-detail-overlay" onClick={onClose}>
      <div className="game-detail-modal" onClick={(e) => e.stopPropagation()}>
        {/* Botón cerrar */}
        <button className="close-button" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <span>Cargando detalles del juego...</span>
          </div>
        ) : (
          <>
            {/* Header con imagen de fondo */}
            <div 
              className="game-detail-header"
              style={{ 
                backgroundImage: `url(${game.background_image || gameDetails?.background_image})` 
              }}
            >
              <div className="header-overlay">
                <div className="game-basic-info">
                  <h1 className="game-title glow-text">{gameDetails?.name || game.name}</h1>
                  <div className="game-meta">
                    <div className="rating-info">
                      <span 
                        className="rating-score"
                        style={{ color: getRatingColor(gameDetails?.rating || game.rating) }}
                      >
                        ★ {(gameDetails?.rating || game.rating)?.toFixed(1) || 'N/A'}
                      </span>
                      <span className="rating-count">
                        ({gameDetails?.ratings_count || 0} votos)
                      </span>
                    </div>
                    
                    {(gameDetails?.metacritic || game.metacritic) && (
                      <div className="metacritic-info">
                        <span className="metacritic-label">Metacritic:</span>
                        <span 
                          className="metacritic-score"
                          style={{ color: getMetacriticColor(gameDetails?.metacritic || game.metacritic) }}
                        >
                          {gameDetails?.metacritic || game.metacritic}
                        </span>
                      </div>
                    )}
                    
                    <div className="release-date">
                      📅 {formatDate(gameDetails?.released || game.released)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navegación de pestañas */}
            <div className="tab-navigation">
              <button 
                className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Vista General
              </button>
              <button 
                className={`tab-button ${activeTab === 'media' ? 'active' : ''}`}
                onClick={() => setActiveTab('media')}
              >
                Media ({allMedia.length})
              </button>
              <button 
                className={`tab-button ${activeTab === 'details' ? 'active' : ''}`}
                onClick={() => setActiveTab('details')}
              >
                Detalles
              </button>
            </div>

            {/* Contenido de las pestañas */}
            <div className="tab-content">
              {activeTab === 'overview' && (
                <div className="overview-tab">
                  {gameDetails?.description_raw && (
                    <div className="game-description">
                      <h3>Descripción</h3>
                      <p>{gameDetails.description_raw}</p>
                    </div>
                  )}
                  
                  <div className="quick-info-grid">
                    <div className="info-card">
                      <h4>Géneros</h4>
                      <div className="genre-list">
                        {(gameDetails?.genres || game.genres || []).map(genre => (
                          <span key={genre.id} className="genre-tag">
                            {genre.name}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="info-card">
                      <h4>Plataformas</h4>
                      <div className="platform-list">
                        {(gameDetails?.platforms || game.platforms || []).map(platform => (
                          <span key={platform.platform.id} className="platform-tag">
                            {platform.platform.name}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {gameDetails?.developers && gameDetails.developers.length > 0 && (
                      <div className="info-card">
                        <h4>Desarrolladores</h4>
                        <div className="developer-list">
                          {gameDetails.developers.map(dev => (
                            <span key={dev.id} className="developer-tag">
                              {dev.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {gameDetails?.publishers && gameDetails.publishers.length > 0 && (
                      <div className="info-card">
                        <h4>Editores</h4>
                        <div className="publisher-list">
                          {gameDetails.publishers.map(pub => (
                            <span key={pub.id} className="publisher-tag">
                              {pub.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'media' && (
                <div className="media-tab">
                  {allMedia.length > 0 ? (
                    <div className="media-viewer">
                      <div className="media-container">
                        {allMedia[currentMediaIndex]?.type === 'video' ? (
                          <video 
                            controls 
                            autoPlay 
                            muted 
                            className="media-video"
                            poster={allMedia[currentMediaIndex].preview}
                          >
                            <source 
                              src={allMedia[currentMediaIndex].data?.max || allMedia[currentMediaIndex].data?.['480']} 
                              type="video/mp4" 
                            />
                            Tu navegador no soporta videos HTML5.
                          </video>
                        ) : (
                          <img 
                            src={allMedia[currentMediaIndex].image} 
                            alt="Screenshot del juego"
                            className="media-image"
                          />
                        )}
                        
                        {allMedia.length > 1 && (
                          <>
                            <button className="media-nav prev" onClick={prevMedia}>
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                              </svg>
                            </button>
                            <button className="media-nav next" onClick={nextMedia}>
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                              </svg>
                            </button>
                          </>
                        )}
                      </div>
                      
                      <div className="media-indicator">
                        {currentMediaIndex + 1} / {allMedia.length}
                        {allMedia[currentMediaIndex]?.type === 'video' && (
                          <span className="media-type-badge">VIDEO</span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="no-media">
                      <p>No hay capturas de pantalla o videos disponibles para este juego.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'details' && (
                <div className="details-tab">
                  <div className="details-grid">
                    <div className="detail-item">
                      <strong>Fecha de lanzamiento:</strong>
                      <span>{formatDate(gameDetails?.released)}</span>
                    </div>
                    
                    <div className="detail-item">
                      <strong>Tiempo de juego promedio:</strong>
                      <span>{formatPlaytime(gameDetails?.playtime)}</span>
                    </div>
                    
                    {gameDetails?.esrb_rating && (
                      <div className="detail-item">
                        <strong>Clasificación ESRB:</strong>
                        <span>{gameDetails.esrb_rating.name}</span>
                      </div>
                    )}
                    
                    {gameDetails?.website && (
                      <div className="detail-item">
                        <strong>Sitio web oficial:</strong>
                        <a 
                          href={gameDetails.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="website-link"
                        >
                          Visitar sitio web
                        </a>
                      </div>
                    )}
                    
                    {gameDetails?.reddit_url && (
                      <div className="detail-item">
                        <strong>Comunidad Reddit:</strong>
                        <a 
                          href={gameDetails.reddit_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="reddit-link"
                        >
                          Ver en Reddit
                        </a>
                      </div>
                    )}
                  </div>
                  
                  {gameDetails?.stores && gameDetails.stores.length > 0 && (
                    <div className="stores-section">
                      <h4>Disponible en:</h4>
                      <div className="stores-list">
                        {gameDetails.stores.map(storeData => (
                          <a
                            key={storeData.id}
                            href={`https://${storeData.store.domain}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="store-link"
                          >
                            {storeData.store.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GameDetail;