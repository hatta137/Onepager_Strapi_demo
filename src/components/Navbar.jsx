import { useState } from 'react'

function Navbar({ isDarkMode, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function handleMenuToggle() {
    setIsMenuOpen((previous) => !previous)
  }

  function handleMenuItemClick() {
    setIsMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-20 border-b border-surface-300/80 bg-surface-50/90 backdrop-blur dark:border-surface-700 dark:bg-surface-900/90">
      <nav
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Hauptnavigation"
      >
        <a href="#hero" className="text-lg font-semibold text-surface-900 dark:text-surface-50">
          Grauton Onepager
        </a>

        <ul className="hidden gap-6 text-sm font-medium md:flex">
          <li><a href="#about" className="hover:text-surface-900 dark:hover:text-surface-50">About</a></li>
          <li><a href="#testimonial" className="hover:text-surface-900 dark:hover:text-surface-50">Testimonial</a></li>
          <li><a href="#contact" className="hover:text-surface-900 dark:hover:text-surface-50">Contact</a></li>
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg border border-surface-300 px-3 py-2 text-sm font-medium hover:bg-surface-200 dark:border-surface-600 dark:hover:bg-surface-800"
            aria-label="Farbschema wechseln"
          >
            {isDarkMode ? 'Light' : 'Dark'}
          </button>

          <button
            type="button"
            onClick={handleMenuToggle}
            className="inline-flex items-center justify-center rounded-lg border border-surface-300 p-2 text-surface-900 hover:bg-surface-200 md:hidden dark:border-surface-600 dark:text-surface-50 dark:hover:bg-surface-800"
            aria-label="Navigationsmenue umschalten"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="sr-only">Menue</span>
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {isMenuOpen ? (
                <path
                  d="M6 6L18 18M6 18L18 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`${isMenuOpen ? 'block' : 'hidden'} border-t border-surface-300 px-6 py-4 md:hidden dark:border-surface-700`}
      >
        <ul className="flex flex-col gap-3 text-sm font-medium">
          <li>
            <a
              href="#about"
              onClick={handleMenuItemClick}
              className="block rounded-md px-2 py-2 hover:bg-surface-200 dark:hover:bg-surface-800"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#testimonial"
              onClick={handleMenuItemClick}
              className="block rounded-md px-2 py-2 hover:bg-surface-200 dark:hover:bg-surface-800"
            >
              Testimonial
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={handleMenuItemClick}
              className="block rounded-md px-2 py-2 hover:bg-surface-200 dark:hover:bg-surface-800"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
