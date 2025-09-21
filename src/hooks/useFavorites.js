// src/hooks/useFavorites.js
import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'cybergames_favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState([]);

  // Cargar favoritos del localStorage al inicio
  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (error) {
      console.error('Error cargando favoritos:', error);
    }
  }, []);

  // Guardar favoritos en localStorage cuando cambien
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error guardando favoritos:', error);
    }
  }, [favorites]);

  const addToFavorites = (game) => {
    if (!isFavorite(game.id)) {
      const favoriteGame = {
        id: game.id,
        name: game.name,
        background_image: game.background_image,
        rating: game.rating,
        released: game.released,
        genres: game.genres,
        platforms: game.platforms,
        metacritic: game.metacritic,
        addedAt: new Date().toISOString()
      };
      setFavorites(prev => [...prev, favoriteGame]);
    }
  };

  const removeFromFavorites = (gameId) => {
    setFavorites(prev => prev.filter(game => game.id !== gameId));
  };

  const isFavorite = (gameId) => {
    return favorites.some(game => game.id === gameId);
  };

  const toggleFavorite = (game) => {
    if (isFavorite(game.id)) {
      removeFromFavorites(game.id);
    } else {
      addToFavorites(game);
    }
  };

  const clearAllFavorites = () => {
    setFavorites([]);
  };

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    toggleFavorite,
    clearAllFavorites,
    favoritesCount: favorites.length
  };
};