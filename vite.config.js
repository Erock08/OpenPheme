import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite-Konfiguration für OpenPheme.
// `server.warmup` lädt die Kern-Module beim Dev-Server-Start vor, damit
// die erste Browser-Anfrage nicht erst on-demand kompilieren muss.
export default defineConfig({
  plugins: [react()],
  server: {
    warmup: {
      clientFiles: [
        './src/App.jsx',
        './src/screens/HomeScreen.jsx',
        './src/screens/ResultsScreen.jsx',
        './src/components/Header.jsx',
        './src/components/SearchBar.jsx',
        './src/components/ArticleCard.jsx',
        './src/components/SkeletonCard.jsx',
        './src/components/FilterBar.jsx',
        './src/i18n/translations.js',
        './src/services/gdelt.js',
      ],
    },
  },
  // Stocks-spezifischer Code wird code-split (React.lazy in App.jsx),
  // hier nur sicherstellen, dass die schwersten Dependencies pre-bundled sind.
  optimizeDeps: {
    include: ['react', 'react-dom', 'axios', 'lucide-react'],
  },
})
