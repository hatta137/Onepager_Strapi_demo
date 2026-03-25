function Testimonial({ homepage }) {
  const quoteText =
    homepage?.testimonialQuote || '"Sauberer Startpunkt, modernes Styling und direkt produktiv einsetzbar."'
  const authorText = homepage?.testimonialAuthor || 'Max Mustermann, Frontend Developer'

  return (
    <section id="testimonial" className="mx-auto w-full max-w-6xl px-6 py-16">
      <blockquote className="rounded-3xl border border-surface-300 bg-surface-50 p-8 text-center dark:border-surface-700 dark:bg-surface-800">
        <p className="text-xl font-medium text-surface-900 dark:text-surface-50">
          {quoteText}
        </p>
        <footer className="mt-4 text-sm text-surface-700 dark:text-surface-200">
          - {authorText}
        </footer>
      </blockquote>
    </section>
  )
}

export default Testimonial
