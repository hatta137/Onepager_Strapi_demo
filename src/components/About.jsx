function About({ homepage }) {
  const fallbackCards = [
    {
      title: 'Klarer Aufbau',
      text: 'Die Seite ist in logisch getrennte Abschnitte gegliedert und leicht erweiterbar.',
    },
    {
      title: 'API Ready',
      text: 'Komponenten sind so strukturiert, dass spaeter Daten aus REST APIs eingebunden werden koennen.',
    },
    {
      title: 'Responsiv',
      text: 'Mobile-first umgesetzt und fuer Tablet sowie Desktop optimiert.',
    },
  ]

  const cards = homepage?.aboutCards?.length ? homepage.aboutCards : fallbackCards

  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-surface-300 bg-surface-50 p-6 dark:border-surface-700 dark:bg-surface-800"
          >
            <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-50">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-surface-700 dark:text-surface-200">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default About
