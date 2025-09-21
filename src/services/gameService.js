// src/services/gameService.js
import axios from 'axios';

const API_KEY = '480c113bd9c84ac0b46c25467a70ae67';
const BASE_URL = 'https://api.rawg.io/api';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    key: API_KEY
  }
});

export const gameService = {
  // Obtener lista de juegos con filtros
  getGames: async (params = {}) => {
    try {
      // Limpiar parámetros vacíos
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([_, value]) => 
          value !== null && value !== undefined && value !== ''
        )
      );

      console.log('Llamada a API con parámetros:', cleanParams);

      const response = await api.get('/games', {
        params: {
          page_size: 20,
          ...cleanParams
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching games:', error);
      throw error;
    }
  },

  // Obtener detalles de un juego específico
  getGameDetails: async (gameId) => {
    try {
      const response = await api.get(`/games/${gameId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching game details:', error);
      throw error;
    }
  },

  // Obtener capturas de pantalla del juego
  getGameScreenshots: async (gameId) => {
    try {
      const response = await api.get(`/games/${gameId}/screenshots`);
      return response.data;
    } catch (error) {
      console.error('Error fetching screenshots:', error);
      throw error;
    }
  },

  // Obtener videos del juego
  getGameVideos: async (gameId) => {
    try {
      const response = await api.get(`/games/${gameId}/movies`);
      return response.data;
    } catch (error) {
      console.error('Error fetching videos:', error);
      throw error;
    }
  },

  // Obtener géneros
  getGenres: async () => {
    try {
      const response = await api.get('/genres');
      return response.data;
    } catch (error) {
      console.error('Error fetching genres:', error);
      throw error;
    }
  },

  // Obtener plataformas
  getPlatforms: async () => {
    try {
      const response = await api.get('/platforms');
      return response.data;
    } catch (error) {
      console.error('Error fetching platforms:', error);
      throw error;
    }
  },

  // Buscar juegos por nombre
  searchGames: async (query, filters = {}) => {
    try {
      const response = await api.get('/games', {
        params: {
          search: query,
          page_size: 20,
          ...filters
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching games:', error);
      throw error;
    }
  }
};