// src/components/SearchBar.js
import React, { useState, useRef, useEffect } from 'react';
import '../styles/SearchBar.css';

const SearchBar = ({ onSearch, placeholder = "Buscar videojuegos..." }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    // Auto-focus en el input al cargar
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    // Búsqueda con debounce para evitar demasiadas llamadas a la API
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      if (onSearch) {
        const trimmedTerm = searchTerm.trim();
        console.log('SearchBar - Enviando búsqueda:', `"${trimmedTerm}"`); // Para debug
        console.log('SearchBar - Longitud del término:', trimmedTerm.length); // Para debug
        onSearch(trimmedTerm);
      }
    }, 800); // Aumentamos a 800ms para que el usuario termine de escribir

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchTerm, onSearch]);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm.trim());
    }
  };

  const handleClear = () => {
    setSearchTerm('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleClear();
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className={`search-input-container ${isFocused ? 'focused' : ''}`}>
          {/* Icono de búsqueda */}
          <div className="search-icon">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </div>

          {/* Input de búsqueda */}
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="search-input cyber-input"
            autoComplete="off"
            spellCheck="false"
          />

          {/* Botón de limpiar */}
          {searchTerm && (
            <button
              type="button"
              onClick={handleClear}
              className="clear-button"
              aria-label="Limpiar búsqueda"
            >
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}

          {/* Efecto de scanner */}
          <div className="search-scanner"></div>
        </div>

        {/* Atajos de teclado */}
        <div className="search-shortcuts">
          <span className="shortcut">
            <kbd>Enter</kbd> para buscar
          </span>
          <span className="shortcut">
            <kbd>Esc</kbd> para limpiar
          </span>
        </div>
      </form>

      {/* Indicador de búsqueda activa */}
      {searchTerm && (
        <div className="search-indicator">
          <span className="search-term">"{searchTerm}"</span>
          <div className="search-pulse"></div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;