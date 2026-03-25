function Footer({ homepage }) {
  const fallbackText = `© ${new Date().getFullYear()} Grauton Template`
  const copyrightText = homepage?.footerCopyrightText || fallbackText

  return (
    <footer className="mt-12 border-t border-surface-300 py-8 dark:border-surface-700">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-surface-600 md:flex-row dark:text-surface-300">
        <p>{copyrightText}</p>
        <a href="#hero" className="font-medium hover:text-surface-900 dark:hover:text-surface-50">
          Zurueck nach oben
        </a>
      </div>
    </footer>
  )
}

export default Footer
