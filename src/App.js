// src/App.js
import React, { useState, useEffect, useCallback } from 'react';
import { gameService } from './services/gameService';
import GameCard from './components/GameCard';
import GameDetail from './components/GameDetail';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import LoadingSpinner, { GameGridSkeleton, FullScreenLoader } from './components/LoadingSpinner';
import { useFavorites } from './hooks/useFavorites';
import './styles/cyberpunk.css';
import './styles/App.css';

function App() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [selectedGame, setSelectedGame] = useState(null);
  const [showGameDetail, setShowGameDetail] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);
  const [totalGames, setTotalGames] = useState(0);
  
  const {
    favorites,
    toggleFavorite,
    isFavorite,
    favoritesCount,
    clearAllFavorites
  } = useFavorites();
  
  const [showFavorites, setShowFavorites] = useState(false);
  const GAMES_PER_PAGE = 20;

  // Función de búsqueda mejorada que busca en múltiples páginas
  const performSearch = useCallback(async (searchQuery = '', newFilters = {}, page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      if (!searchQuery.trim()) {
        // Si no hay búsqueda, cargar normalmente
        const params = {
          page: page,
          page_size: GAMES_PER_PAGE,
          ...newFilters
        };

        const data = await gameService.getGames(params);
        setGames(data.results || []);
        setTotalGames(data.count || 0);
        setTotalPages(Math.ceil((data.count || 0) / GAMES_PER_PAGE));
        setCurrentPage(page);
        return;
      }

      // Para búsquedas, obtener más resultados para filtrar mejor
      const searchTerms = searchQuery.toLowerCase().trim();
      const params = {
        page: 1,
        page_size: 40, // Buscar más resultados para filtrar
        search: searchQuery.trim(),
        ...newFilters
      };

      console.log('Realizando búsqueda con:', params);

      const data = await gameService.getGames(params);
      let results = data.results || [];
      
      // Filtro inteligente para búsquedas de múltiples palabras
      if (searchTerms.includes(' ')) {
        results = results.filter(game => {
          const gameName = game.name.toLowerCase();
          
          // Para frases como "Hollow Knight dasddas" que no existen
          // Solo mostrar si contiene la frase completa o al menos las palabras principales
          const words = searchTerms.split(' ').filter(word => word.length > 2); // Ignorar palabras muy cortas
          
          // Debe contener al menos las palabras principales (más de 2 caracteres)
          return words.every(word => gameName.includes(word)) || gameName.includes(searchTerms);
        });
      }
      
      // Ordenar por relevancia
      results.sort((a, b) => {
        const aName = a.name.toLowerCase();
        const bName = b.name.toLowerCase();
        
        // Coincidencia exacta
        if (aName === searchTerms) return -1;
        if (bName === searchTerms) return 1;
        
        // Empieza con el término
        if (aName.startsWith(searchTerms) && !bName.startsWith(searchTerms)) return -1;
        if (bName.startsWith(searchTerms) && !aName.startsWith(searchTerms)) return 1;
        
        // Por rating
        return (b.rating || 0) - (a.rating || 0);
      });
      
      // Limitar a los primeros 20 resultados más relevantes
      results = results.slice(0, GAMES_PER_PAGE);
      
      setGames(results);
      setTotalGames(results.length);
      setTotalPages(1); // Solo una página para búsquedas filtradas
      setCurrentPage(1);
      
      console.log(`Búsqueda de "${searchQuery}": ${results.length} resultados relevantes`);
      
    } catch (error) {
      console.error('Error en búsqueda:', error);
      setError('Error al cargar los juegos.');
      setGames([]);
      setTotalGames(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, []);

  // Cargar juegos iniciales
  useEffect(() => {
    const loadInitial = async () => {
      try {
        setInitialLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const data = await gameService.getGames({
          page: 1,
          page_size: GAMES_PER_PAGE,
          ordering: '-rating'
        });
        
        setGames(data.results || []);
        setTotalGames(data.count || 0);
        setTotalPages(Math.ceil((data.count || 0) / GAMES_PER_PAGE));
        setCurrentPage(1);
      } catch (error) {
        setError('Error al cargar los juegos iniciales.');
      } finally {
        setInitialLoading(false);
      }
    };
    
    loadInitial();
  }, []);

  // Manejar búsqueda
  const handleSearch = useCallback((term) => {
    console.log('Búsqueda solicitada:', term);
    setSearchTerm(term);
    performSearch(term, filters, 1);
  }, [filters, performSearch]);

  // Manejar filtros
  const handleFiltersChange = useCallback((newFilters) => {
    console.log('Filtros cambiados:', newFilters);
    setFilters(newFilters);
    performSearch(searchTerm, newFilters, 1);
  }, [searchTerm, performSearch]);

  // Manejar cambio de página
  const handlePageChange = useCallback((newPage) => {
    if (newPage >= 1 && newPage <= totalPages && newPage !== currentPage) {
      performSearch(searchTerm, filters, newPage);
      // Scroll hacia arriba suavemente
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [searchTerm, filters, totalPages, currentPage, performSearch]);

  const handleGameClick = (game) => {
    setSelectedGame(game);
    setShowGameDetail(true);
  };

  const handleCloseGameDetail = () => {
    setShowGameDetail(false);
    setSelectedGame(null);
  };

  const toggleFilters = () => {
    setShowFilters(prev => !prev);
  };

  const clearAll = () => {
    setSearchTerm('');
    setFilters({});
    performSearch('', {}, 1);
  };

  const toggleFavoritesView = () => {
    setShowFavorites(prev => !prev);
    if (!showFavorites) {
      // Mostrar favoritos
      setGames(favorites);
      setTotalGames(favorites.length);
      setTotalPages(1);
      setCurrentPage(1);
    } else {
      // Volver a la vista normal
      if (searchTerm || Object.keys(filters).length > 0) {
        performSearch(searchTerm, filters, 1);
      } else {
        performSearch('', {}, 1);
      }
    }
  };

  const getStatusText = () => {
    if (loading && games.length === 0) {
      return 'Buscando...';
    }
    
    if (showFavorites) {
      return `${favoritesCount} ${favoritesCount === 1 ? 'juego favorito' : 'juegos favoritos'}`;
    }
    
    if (searchTerm.trim()) {
      if (totalGames === 0) {
        return `No se encontraron juegos que contengan "${searchTerm}"`;
      }
      return `${totalGames} ${totalGames === 1 ? 'juego encontrado' : 'juegos encontrados'} para "${searchTerm}"`;
    }
    
    return `${totalGames.toLocaleString()} juegos disponibles`;
  };

  // Componente de paginación
  const Pagination = () => {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
      const pages = [];
      const maxVisiblePages = 7;
      
      if (totalPages <= maxVisiblePages) {
        for (let i = 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Siempre mostrar primera página
        pages.push(1);
        
        if (currentPage > 4) {
          pages.push('...');
        }
        
        // Páginas alrededor de la actual
        const start = Math.max(2, currentPage - 2);
        const end = Math.min(totalPages - 1, currentPage + 2);
        
        for (let i = start; i <= end; i++) {
          if (!pages.includes(i)) {
            pages.push(i);
          }
        }
        
        if (currentPage < totalPages - 3) {
          pages.push('...');
        }
        
        // Siempre mostrar última página
        if (!pages.includes(totalPages)) {
          pages.push(totalPages);
        }
      }
      
      return pages;
    };

    return (
      <div className="pagination">
        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ‹ Anterior
        </button>
        
        <div className="pagination-numbers">
          {getPageNumbers().map((page, index) => (
            page === '...' ? (
              <span key={index} className="pagination-dots">...</span>
            ) : (
              <button
                key={page}
                className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            )
          ))}
        </div>
        
        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Siguiente ›
        </button>
      </div>
    );
  };

  if (initialLoading) {
    return <FullScreenLoader message="Cargando base de datos de juegos..." />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="app-title glow-text">
              <span className="title-cyber">CYBER</span>
              <span className="title-games">GAMES</span>
            </h1>
            <p className="app-subtitle">Tu portal a la matriz de videojuegos</p>
          </div>
          
          <div className="header-actions">
            <button
              className={`favorites-btn cyber-button ${showFavorites ? 'active' : ''}`}
              onClick={toggleFavoritesView}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              Favoritos ({favoritesCount})
            </button>
            
            <button
              className="filter-toggle-btn cyber-button"
              onClick={toggleFilters}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>
              </svg>
              Filtros
            </button>
          </div>
        </div>
        
        <div className="search-section">
          <SearchBar
            onSearch={handleSearch}
            placeholder="Buscar videojuegos por nombre..."
          />
        </div>
        
        <div className="status-bar">
          <div className="status-info">
            <span className="status-text">{getStatusText()}</span>
            {totalPages > 1 && !showFavorites && (
              <span className="page-info">
                Página {currentPage} de {totalPages}
              </span>
            )}
            {(searchTerm || Object.keys(filters).length > 0) && (
              <button className="clear-all-btn" onClick={clearAll}>
                Limpiar todo
              </button>
            )}
          </div>
          
          <div className="connection-status">
            <div className="status-dot"></div>
            <span>Conectado a RAWG</span>
          </div>
        </div>
      </header>

      <FilterPanel
        isOpen={showFilters}
        onToggle={toggleFilters}
        onFiltersChange={handleFiltersChange}
      />

      {showFilters && (
        <div className="filter-overlay" onClick={toggleFilters}></div>
      )}

      <main className="main-content">
        {error ? (
          <div className="error-container">
            <div className="error-content">
              <div className="error-icon">⚠️</div>
              <h3>Error de conexión</h3>
              <p>{error}</p>
              <button
                className="retry-button cyber-button"
                onClick={() => performSearch(searchTerm, filters, currentPage)}
              >
                Reintentar
              </button>
            </div>
          </div>
        ) : (
          <>
            {!loading && games.length === 0 ? (
              <div className="no-games-container">
                <div className="no-games-content">
                  <div className="no-games-icon">🎮</div>
                  <h3>No se encontraron juegos</h3>
                  <p>
                    {showFavorites 
                      ? 'No tienes juegos favoritos aún. ¡Agrega algunos haciendo clic en el corazón!'
                      : searchTerm 
                      ? `No hay resultados para "${searchTerm}"`
                      : 'No hay juegos disponibles'
                    }
                  </p>
                  <button className="clear-filters-btn cyber-button" onClick={clearAll}>
                    {showFavorites ? 'Ver todos los juegos' : 'Limpiar filtros'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="games-section">
                {loading ? (
                  <GameGridSkeleton count={12} />
                ) : (
                  <>
                    <div className="games-grid">
                      {games.map((game) => (
                        <GameCard
                          key={`${game.id}-${game.slug || game.name}`}
                          game={game}
                          onClick={handleGameClick}
                          isFavorite={isFavorite(game.id)}
                          onToggleFavorite={toggleFavorite}
                        />
                      ))}
                    </div>
                    
                    {/* Paginación - solo mostrar si no estamos en favoritos */}
                    {!showFavorites && <Pagination />}
                  </>
                )}
              </div>
            )}
          </>
        )}
      </main>

      <GameDetail
        game={selectedGame}
        isOpen={showGameDetail}
        onClose={handleCloseGameDetail}
        isFavorite={selectedGame ? isFavorite(selectedGame.id) : false}
        onToggleFavorite={toggleFavorite}
      />

      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-info">
            <p>
              Powered by{' '}
              <a href="https://rawg.io" target="_blank" rel="noopener noreferrer" className="footer-link">
                RAWG API
              </a>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="cyber-line"></div>
          <p>&copy; 2025 CyberGames</p>
        </div>
      </footer>
    </div>
  );
}

export default App;