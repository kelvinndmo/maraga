import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { CommandPalette } from './components/CommandPalette'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { scrollToTop } from './lib/scroll'
import { About } from './pages/About'
import { Counties } from './pages/Counties'
import { County } from './pages/County'
import { Home } from './pages/Home'
import { Issues } from './pages/Issues'
import { Join } from './pages/Join'
import { NotFound } from './pages/NotFound'
import { Pillars } from './pages/Pillars'
import { Press } from './pages/Press'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Pages />
      <CommandPalette />
    </BrowserRouter>
  )
}

function Pages() {
  const location = useLocation()

  // Start each new page at the top, unless the link points at a section (#id).
  useEffect(() => {
    if (!location.hash) scrollToTop()
  }, [location.pathname, location.hash])

  return (
    <>
      <main>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/issues" element={<Issues />} />
          <Route path="/pillars" element={<Pillars />} />
          <Route path="/counties" element={<Counties />} />
          <Route path="/counties/:slug" element={<County />} />
          <Route path="/press" element={<Press />} />
          <Route path="/join" element={<Join />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
