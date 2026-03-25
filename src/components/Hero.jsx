function Hero({ homepage }) {
  const badgeText = homepage?.heroBadgeText || 'React + Tailwind Starter'
  const titleText = homepage?.heroTitle || 'Moderne Basis fuer dein naechstes Webprojekt.'
  const subtitleText =
    homepage?.heroSubtitle ||
    'Ein schlanker Onepager mit klarer Struktur, hellen Grautoenen und vorbereitet fuer API-Integration.'
  const ctaPrimaryText = homepage?.heroCtaPrimaryText || 'Kontakt aufnehmen'
  const ctaSecondaryText = homepage?.heroCtaSecondaryText || 'Mehr erfahren'

  return (
    <section id="hero" className="mx-auto w-full max-w-6xl px-6 pb-16 pt-20 md:pt-28">
      <div className="rounded-3xl border border-surface-300 bg-surface-50 p-8 shadow-sm dark:border-surface-600 dark:bg-surface-800">
        <p className="text-sm font-semibold uppercase tracking-wide text-surface-600 dark:text-surface-200">
          {badgeText}
        </p>
        {homepage?.heroImageUrl ? (
          <img
            src={homepage.heroImageUrl}
            alt="Hero Bild"
            className="my-6 w-full rounded-2xl object-cover"
          />
        ) : null}
        <h1 className="mt-4 text-4xl font-bold leading-tight text-surface-900 md:text-5xl dark:text-surface-50">
          {titleText}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-surface-700 dark:text-surface-100">
          {subtitleText}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#contact"
            className="rounded-lg bg-surface-900 px-5 py-3 text-sm font-semibold text-surface-50 hover:bg-surface-700 dark:bg-surface-50 dark:text-surface-900 dark:hover:bg-surface-200"
          >
            {ctaPrimaryText}
          </a>
          <a
            href="#about"
            className="rounded-lg border border-surface-300 px-5 py-3 text-sm font-semibold text-surface-800 hover:bg-surface-200 dark:border-surface-600 dark:text-surface-50 dark:hover:bg-surface-700"
          >
            {ctaSecondaryText}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
