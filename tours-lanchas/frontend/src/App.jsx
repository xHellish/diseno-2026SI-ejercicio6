import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import ToursPage from './pages/ToursPage.jsx'
import GuiasPage from './pages/GuiasPage.jsx'
import ReservasPage from './pages/ReservasPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-ocean-900">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tours" element={<ToursPage />} />
            <Route path="/guias" element={<GuiasPage />} />
            <Route path="/reservas" element={<ReservasPage />} />
          </Routes>
        </main>
        <footer className="bg-ocean-800 border-t border-ocean-700 py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-ocean-500 text-sm">
              © 2026 Tours en Lanchas — Guias Locales de Costa Rica
            </p>
            <p className="text-ocean-600 text-xs mt-2">
              Conectando viajeros con experiencias autenticas en el mar
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
