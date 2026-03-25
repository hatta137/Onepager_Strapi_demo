function Contact({ homepage }) {
  const titleText = homepage?.contactTitle || 'Kontakt'
  const descriptionText =
    homepage?.contactDescription ||
    'Schreib uns kurz dein Anliegen. Das Formular ist als Platzhalter fuer spaetere API-Anbindung vorbereitet.'
  const placeholderName = homepage?.contactPlaceholderName || 'Dein Name'
  const placeholderEmail = homepage?.contactPlaceholderEmail || 'name@beispiel.de'
  const placeholderMessage = homepage?.contactPlaceholderMessage || 'Wie koennen wir helfen?'
  const buttonText = homepage?.contactButtonText || 'Nachricht senden'

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="rounded-3xl border border-surface-300 bg-surface-50 p-8 dark:border-surface-700 dark:bg-surface-800">
        <h2 className="text-2xl font-semibold text-surface-900 dark:text-surface-50">{titleText}</h2>
        <p className="mt-2 text-sm text-surface-700 dark:text-surface-200">
          {descriptionText}
        </p>

        <form className="mt-6 grid gap-4 md:grid-cols-2" aria-label="Kontaktformular">
          <label className="flex flex-col text-sm font-medium text-surface-800 dark:text-surface-100">
            Name
            <input
              type="text"
              name="name"
              className="mt-2 rounded-lg border border-surface-300 bg-surface-100 px-3 py-2 text-surface-900 placeholder:text-surface-600 dark:border-surface-600 dark:bg-surface-900 dark:text-surface-100 dark:placeholder:text-surface-300"
              placeholder={placeholderName}
            />
          </label>
          <label className="flex flex-col text-sm font-medium text-surface-800 dark:text-surface-100">
            E-Mail
            <input
              type="email"
              name="email"
              className="mt-2 rounded-lg border border-surface-300 bg-surface-100 px-3 py-2 text-surface-900 placeholder:text-surface-600 dark:border-surface-600 dark:bg-surface-900 dark:text-surface-100 dark:placeholder:text-surface-300"
              placeholder={placeholderEmail}
            />
          </label>
          <label className="flex flex-col text-sm font-medium text-surface-800 md:col-span-2 dark:text-surface-100">
            Nachricht
            <textarea
              name="message"
              rows="4"
              className="mt-2 rounded-lg border border-surface-300 bg-surface-100 px-3 py-2 text-surface-900 placeholder:text-surface-600 dark:border-surface-600 dark:bg-surface-900 dark:text-surface-100 dark:placeholder:text-surface-300"
              placeholder={placeholderMessage}
            />
          </label>
          <div className="md:col-span-2">
            <button
              type="button"
              className="rounded-lg bg-surface-900 px-5 py-3 text-sm font-semibold text-surface-50 hover:bg-surface-700 dark:bg-surface-50 dark:text-surface-900 dark:hover:bg-surface-200"
            >
              {buttonText}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
