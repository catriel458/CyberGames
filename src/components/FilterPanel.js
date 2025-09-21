// src/components/FilterPanel.js
import React, { useState, useEffect } from 'react';
import { gameService } from '../services/gameService';
import '../styles/FilterPanel.css';

const FilterPanel = ({ onFiltersChange, isOpen, onToggle }) => {
  const [genres, setGenres] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [filters, setFilters] = useState({
    genres: '',
    platforms: '',
    metacritic: '',
    ordering: '-rating',
    dates: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFilterData();
  }, []);

  const loadFilterData = async () => {
    try {
      setLoading(true);
      const [genresData, platformsData] = await Promise.all([
        gameService.getGenres(),
        gameService.getPlatforms()
      ]);
      
      setGenres(genresData.results || []);
      setPlatforms(platformsData.results || []);
    } catch (error) {
      console.error('Error loading filter data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = {
      ...filters,
      [filterType]: value
    };
    setFilters(newFilters);
    
    // Enviar filtros al componente padre
    if (onFiltersChange) {
      onFiltersChange(newFilters);
    }
  };

  const clearFilters = () => {
    const clearedFilters = {
      genres: '',
      platforms: '',
      metacritic: '',
      ordering: '-rating',
      dates: ''
    };
    setFilters(clearedFilters);
    if (onFiltersChange) {
      onFiltersChange(clearedFilters);
    }
  };

  const popularGenres = genres.slice(0, 12); // Mostrar solo los 12 géneros más populares
  const popularPlatforms = platforms.slice(0, 10); // Mostrar solo las 10 plataformas más populares

  if (loading) {
    return (
      <div className={`filter-panel ${isOpen ? 'open' : ''}`}>
        <div className="filter-loading">
          <div className="loading-spinner"></div>
          <span>Cargando filtros...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`filter-panel ${isOpen ? 'open' : ''}`}>
      {/* Header del panel */}
      <div className="filter-header">
        <h3 className="filter-title glow-text">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>
          </svg>
          Filtros Avanzados
        </h3>
        <button 
          className="filter-toggle cyber-button"
          onClick={onToggle}
          aria-label="Cerrar filtros"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>

      <div className="filter-content">
        {/* Ordenamiento */}
        <div className="filter-section">
          <label className="filter-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z"/>
            </svg>
            Ordenar por
          </label>
          <select 
            value={filters.ordering} 
            onChange={(e) => handleFilterChange('ordering', e.target.value)}
            className="filter-select cyber-input"
          >
            <option value="-rating">⭐ Mejor calificados</option>
            <option value="-released">📅 Más recientes</option>
            <option value="-added">🔥 Más populares</option>
            <option value="-metacritic">🏆 Mejor Metacritic</option>
            <option value="name">🔤 Nombre A-Z</option>
            <option value="-name">🔤 Nombre Z-A</option>
          </select>
        </div>

        {/* Calificación Metacritic */}
        <div className="filter-section">
          <label className="filter-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            Calificación Metacritic
          </label>
          <select 
            value={filters.metacritic} 
            onChange={(e) => handleFilterChange('metacritic', e.target.value)}
            className="filter-select cyber-input"
          >
            <option value="">Todas las calificaciones</option>
            <option value="90,100">90-100 (Excelente)</option>
            <option value="80,89">80-89 (Muy bueno)</option>
            <option value="70,79">70-79 (Bueno)</option>
            <option value="60,69">60-69 (Regular)</option>
            <option value="1,59">Menos de 60</option>
          </select>
        </div>

        {/* Géneros */}
        <div className="filter-section">
          <label className="filter-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            Géneros
          </label>
          <select 
            value={filters.genres} 
            onChange={(e) => handleFilterChange('genres', e.target.value)}
            className="filter-select cyber-input"
          >
            <option value="">Todos los géneros</option>
            {popularGenres.map(genre => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>
        </div>

        {/* Plataformas */}
        <div className="filter-section">
          <label className="filter-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14,6H4A2,2 0 0,0 2,8V16A2,2 0 0,0 4,18H14A2,2 0 0,0 16,16V8A2,2 0 0,0 14,6Z"/>
            </svg>
            Plataformas
          </label>
          <select 
            value={filters.platforms} 
            onChange={(e) => handleFilterChange('platforms', e.target.value)}
            className="filter-select cyber-input"
          >
            <option value="">Todas las plataformas</option>
            {popularPlatforms.map(platform => (
              <option key={platform.id} value={platform.id}>
                {platform.name}
              </option>
            ))}
          </select>
        </div>

        {/* Año de lanzamiento */}
        <div className="filter-section">
          <label className="filter-label">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
            </svg>
            Año de lanzamiento
          </label>
          <select 
            value={filters.dates} 
            onChange={(e) => handleFilterChange('dates', e.target.value)}
            className="filter-select cyber-input"
          >
            <option value="">Todos los años</option>
            <option value="2024-01-01,2024-12-31">2024</option>
            <option value="2023-01-01,2023-12-31">2023</option>
            <option value="2022-01-01,2022-12-31">2022</option>
            <option value="2021-01-01,2021-12-31">2021</option>
            <option value="2020-01-01,2020-12-31">2020</option>
            <option value="2015-01-01,2019-12-31">2015-2019</option>
            <option value="2010-01-01,2014-12-31">2010-2014</option>
            <option value="2000-01-01,2009-12-31">2000-2009</option>
          </select>
        </div>

        {/* Botón para limpiar filtros */}
        <div className="filter-actions">
          <button 
            onClick={clearFilters}
            className="clear-filters-btn cyber-button"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
            Limpiar filtros
          </button>
        </div>

        {/* Indicador de filtros activos */}
        {(filters.genres || filters.platforms || filters.metacritic || filters.dates || filters.ordering !== '-rating') && (
          <div className="active-filters">
            <span className="active-filters-label">Filtros activos:</span>
            <div className="filter-chips">
              {filters.ordering !== '-rating' && (
                <span className="filter-chip">
                  Ordenamiento: {filters.ordering}
                </span>
              )}
              {filters.genres && (
                <span className="filter-chip">
                  Género: {genres.find(g => g.id.toString() === filters.genres)?.name}
                </span>
              )}
              {filters.platforms && (
                <span className="filter-chip">
                  Plataforma: {platforms.find(p => p.id.toString() === filters.platforms)?.name}
                </span>
              )}
              {filters.metacritic && (
                <span className="filter-chip">
                  Metacritic: {filters.metacritic}
                </span>
              )}
              {filters.dates && (
                <span className="filter-chip">
                  Año: {filters.dates}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPanel;