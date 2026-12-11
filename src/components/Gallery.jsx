function Gallery({ imagenes, imagenSeleccionada, onSeleccionar, nombre }) {
  return (
    <section aria-label="Galería de imágenes">
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <img src={imagenSeleccionada} alt={nombre} className="aspect-square w-full object-cover transition duration-300" />
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {imagenes.map((imagen) => {
          const activa = imagen.imagen === imagenSeleccionada
          return (
            <button
              key={imagen.id}
              type="button"
              onClick={() => onSeleccionar(imagen.imagen)}
              aria-label={`Ver en color ${imagen.nombre}`}
              aria-pressed={activa}
              className={`overflow-hidden rounded-lg border-2 transition duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                activa ? 'border-indigo-600' : 'border-transparent opacity-70'
              }`}
            >
              <img src={imagen.imagen} alt="" className="aspect-square w-full object-cover" />
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Gallery
