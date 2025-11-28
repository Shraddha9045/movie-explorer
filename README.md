# 🎬 Movie Explorer

A modern React application for searching and exploring movies using the OMDb API with React Query for efficient state management.

## ✨ Features

- 🔍 **Real-time Movie Search** - Search movies instantly with live results
- 📄 **Detailed Movie Information** - View comprehensive movie details including cast, plot, ratings
- ⭐ **Favorites System** - Add/remove movies to your personal favorites list
- 🔄 **Pagination** - Browse through multiple pages of search results
- ⚡ **Fast Performance** - React Query caching for lightning-fast user experience
- 📱 **Responsive Design** - Fully responsive UI that works on all devices
- 🚫 **Error Handling** - Graceful error handling for failed API calls
- ⏳ **Loading States** - Beautiful loading skeletons and spinners

## 🛠️ Tech Stack

- **Frontend**: React.js 19
- **State Management**: React Query (@tanstack/react-query)
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **API**: OMDb API (Open Movie Database)

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd movie-explorer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.js       # Navigation header
│   ├── SearchBar.js    # Movie search input
│   ├── MovieCard.js    # Movie display card
│   ├── LoadingSpinner.js # Loading states
│   └── Pagination.js   # Page navigation
├── pages/              # Page components
│   ├── Home.js         # Main search page
│   ├── MovieDetail.js  # Individual movie details
│   ├── Favorites.js    # User's favorite movies
│   └── NotFound.js     # 404 error page
├── hooks/              # Custom React hooks
│   ├── useMovies.js    # Movie search hook
│   ├── useMovieDetails.js # Movie details hook
│   └── useFavorites.js # Favorites management hook
├── utils/              # Utility functions
│   ├── api.js          # API configuration and calls
│   └── localStorage.js # Local storage helpers
└── App.js              # Main application component
```

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 🌟 Key Features Implementation

### React Query Integration
- Efficient caching and background updates
- Automatic retry on failed requests
- Loading and error states management
- Stale-while-revalidate strategy

### Favorites System
- LocalStorage persistence
- Add/remove functionality
- Real-time UI updates
- Persistent across browser sessions

### Responsive Design
- Mobile-first approach
- Tailwind CSS utility classes
- Flexible grid layouts
- Touch-friendly interactions

## 🔑 API Configuration

The app uses the OMDb API with a free API key. For production use, you should:

1. Get your own API key from [OMDb API](http://www.omdbapi.com/apikey.aspx)
2. Replace the API key in `src/utils/api.js`
3. Consider using environment variables for API keys

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [OMDb API](http://www.omdbapi.com/) for providing movie data
- [React Query](https://tanstack.com/query) for excellent state management
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling