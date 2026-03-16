import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import ContentPage from './pages/ContentPage'
import ResourcesPage from './pages/ResourcesPage'
import PinterestHubPage from './pages/PinterestHubPage'
import SearchResultsPage from './pages/SearchResultsPage'
import './App.css'

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-dark text-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/pinterest" element={<PinterestHubPage />} />
              <Route path="/:category/:slug" element={<ContentPage />} />
              <Route path="/:category" element={<CategoryPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  )
}

export default App
