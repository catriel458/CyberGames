# CyberGames 🎮

**Tu portal a la matriz de videojuegos**

CyberGames es una aplicación web moderna para explorar y descubrir videojuegos, construida con React y diseñada con una estética cyberpunk futurista. Permite a los usuarios buscar, filtrar y gestionar sus juegos favoritos con una interfaz intuitiva y visualmente atractiva.

## 🌐 Demo en Vivo

🚀 **[Ver CyberGames en acción](https://cyber-games-ten.vercel.app/)**

## ✨ Características Principales

### 🔍 Búsqueda Inteligente
- **Búsqueda en tiempo real** con resultados optimizados
- **Filtrado inteligente** para búsquedas de múltiples palabras
- **Ordenamiento por relevancia** basado en coincidencias exactas y rating

### 🎯 Sistema de Filtros Avanzados
- Filtros por género, plataforma, año de lanzamiento
- Panel de filtros deslizable y responsive
- Combinación de búsqueda y filtros

### ❤️ Gestión de Favoritos
- **Favoritos persistentes** guardados en localStorage
- Contador de favoritos en tiempo real
- Vista dedicada para juegos favoritos
- Función para limpiar todos los favoritos

### 🎨 Interfaz Cyberpunk
- **Diseño futurista** con efectos de neón y glow
- **Animaciones fluidas** y transiciones suaves
- **Responsive design** optimizado para todos los dispositivos
- **Skeletons de carga** para mejor UX

### 📄 Paginación Inteligente
- Navegación por páginas con controles intuitivos
- Indicadores visuales de página actual
- Scroll automático al cambiar de página

### 🎮 Detalles de Juegos
- **Modal detallado** con información completa
- Screenshots, descripción, géneros y plataformas
- Rating y fecha de lanzamiento
- Enlaces a tiendas oficiales

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Biblioteca principal
- **JavaScript ES6+** - Lenguaje de programación
- **CSS3** - Estilos con efectos cyberpunk
- **CSS Grid/Flexbox** - Layout responsive

### APIs y Servicios
- **RAWG API** - Base de datos de videojuegos
- **Vercel** - Deployment y hosting

### Herramientas de Desarrollo
- **Create React App** - Configuración base
- **ESLint** - Linting de código
- **Git** - Control de versiones

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm o yarn
- API Key de RAWG (opcional, incluye una de desarrollo)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/cyber-games.git
cd cyber-games
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno** (opcional)
```bash
# Crear archivo .env en la raíz del proyecto
echo "REACT_APP_RAWG_API_KEY=tu_api_key_aqui" > .env
```

4. **Ejecutar en modo desarrollo**
```bash
npm start
```

5. **Abrir en el navegador**
```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
cyber-games/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/          # Componentes React
│   │   ├── GameCard.js     # Tarjeta de juego
│   │   ├── GameDetail.js   # Modal de detalles
│   │   ├── SearchBar.js    # Barra de búsqueda
│   │   ├── FilterPanel.js  # Panel de filtros
│   │   └── LoadingSpinner.js # Componentes de carga
│   ├── services/           # Servicios de API
│   │   └── gameService.js  # Integración con RAWG API
│   ├── hooks/              # Custom hooks
│   │   └── useFavorites.js # Gestión de favoritos
│   ├── styles/             # Archivos CSS
│   │   ├── App.css        # Estilos principales
│   │   └── cyberpunk.css  # Tema cyberpunk
│   ├── App.js             # Componente principal
│   └── index.js           # Punto de entrada
├── package.json
└── README.md
```

## 🎮 Funcionalidades Detalladas

### Búsqueda Avanzada
- Búsqueda por nombre del juego
- Filtrado inteligente para frases múltiples
- Priorización por coincidencia exacta y rating
- Límite de 40 resultados por búsqueda para mejor rendimiento

### Sistema de Favoritos
```javascript
// Funciones principales
- toggleFavorite(game)     // Agregar/quitar favorito
- isFavorite(gameId)       // Verificar si es favorito
- clearAllFavorites()      // Limpiar todos los favoritos
- favoritesCount           // Contador de favoritos
```

### Filtros Disponibles
- **Géneros**: Action, Adventure, RPG, Strategy, etc.
- **Plataformas**: PC, PlayStation, Xbox, Nintendo, Mobile
- **Año de lanzamiento**: Rango de años personalizable
- **Rating**: Filtro por puntuación mínima

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm start                 # Ejecutar en modo desarrollo
npm test                  # Ejecutar tests
npm run build            # Crear build de producción
npm run eject            # Exponer configuración (irreversible)

# Deployment
npm run deploy           # Deploy a GitHub Pages (si está configurado)
```


¿Encontraste un bug? Por favor, crea un issue con:
- **Descripción** clara del problema
- **Pasos** para reproducir el bug
- **Comportamiento esperado** vs actual
- **Screenshots** si es aplicable
- **Información del navegador** y dispositivo



⭐ **¡Si te gusta el proyecto, dale una estrella!** ⭐

**CyberGames** - *Conectando gamers con su próxima aventura digital*
