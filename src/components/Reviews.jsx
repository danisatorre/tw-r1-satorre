import Stars from './Stars'

function Reviews({ opiniones }) {
  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold">Opiniones de clientes</h2>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {opiniones.map((opinion) => (
          <article
            key={opinion.id}
            className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <Stars valor={opinion.estrellas} tamano="h-4 w-4" />
            <p className="mt-3 flex-1 text-gray-700">“{opinion.texto}”</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                {opinion.autor.charAt(0)}
              </span>
              <div>
                <p className="font-semibold">{opinion.autor}</p>
                <p className="text-xs text-gray-500">{opinion.fecha}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Reviews
