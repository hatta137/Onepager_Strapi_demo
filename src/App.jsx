import { useEffect, useState } from 'react'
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

  function handleToggleTheme() {
    setIsDarkMode((previous) => !previous)
  }

  return (
    <div className="min-h-screen bg-surface-100 dark:bg-surface-900">
      <Navbar isDarkMode={isDarkMode} onToggleTheme={handleToggleTheme} />
      <main>
        <Hero />
        <About />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
