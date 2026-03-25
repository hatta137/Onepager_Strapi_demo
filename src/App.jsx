import { useEffect, useState } from 'react'
import { fetchHomepage } from './api/strapi'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Testimonial from './components/Testimonial'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }
    const storedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    return storedTheme ? storedTheme === 'dark' : prefersDark
  })

  const [homepage, setHomepage] = useState(null)

  useEffect(() => {
    const root = document.documentElement
    if (isDarkMode) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      return
    }
    root.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }, [isDarkMode])

  useEffect(() => {
    fetchHomepage()
      .then(setHomepage)
      .catch((err) => {
        console.error('Fehler beim Laden von Strapi Homepage:', err)
      })
  }, [])

  function handleToggleTheme() {
    setIsDarkMode((previous) => !previous)
  }

  return (
    <div className="min-h-screen bg-surface-100 dark:bg-surface-900">
      <Navbar isDarkMode={isDarkMode} onToggleTheme={handleToggleTheme} />
      <main>
        <Hero homepage={homepage} />
        <About homepage={homepage} />
        <Testimonial homepage={homepage} />
        <Contact homepage={homepage} />
      </main>
      <Footer homepage={homepage} />
    </div>
  )
}

export default App
