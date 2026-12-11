function Stars({ valor, tamano = 'h-5 w-5' }) {
  return (
    <div className="flex" aria-label={`${valor} de 5 estrellas`} role="img">
      {[1, 2, 3, 4, 5].map((n) => {
        const relleno = valor >= n ? 'text-amber-400' : valor >= n - 0.5 ? 'text-amber-300' : 'text-gray-300'
        return (
          <svg key={n} className={`${tamano} ${relleno}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
          </svg>
        )
      })}
    </div>
  )
}

export default Stars
