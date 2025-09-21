// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/cyberpunk.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Configuración de la página
document.title = 'CyberGames - Portal de Videojuegos';

// Meta tags dinámicos
const metaDescription = document.createElement('meta');
metaDescription.name = 'description';
metaDescription.content = 'Descubre los mejores videojuegos con CyberGames. Explora nuestra base de datos con más de 500,000 juegos con información detallada, capturas y videos.';
document.getElementsByTagName('head')[0].appendChild(metaDescription);

const metaKeywords = document.createElement('meta');
metaKeywords.name = 'keywords';
metaKeywords.content = 'videojuegos, games, gaming, cyberpunk, steam, playstation, xbox, nintendo, pc gaming, rawg, api';
document.getElementsByTagName('head')[0].appendChild(metaKeywords);

// Prevenir zoom en inputs en iOS
const metaViewport = document.querySelector('meta[name="viewport"]');
if (metaViewport) {
  metaViewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
}