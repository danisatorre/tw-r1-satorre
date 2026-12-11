import { useState } from 'react'
import Stars from './Stars'

const formatoEuros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

function ProductInfo({ producto, colorElegido, onElegirColor }) {
  const [versionElegida, setVersionElegida] = useState(producto.versiones[0])
  const [unidades, setUnidades] = useState(1)

  const precioFinal = (producto.precio + versionElegida.extra) * unidades

  return (
    <section className="flex flex-col">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{producto.marca}</p>
      <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{producto.nombre}</h1>

      <div className="mt-3 flex items-center gap-2">
        <Stars valor={producto.valoracion} />
        <span className="text-sm text-gray-600">
          {producto.valoracion} ({producto.numOpiniones} opiniones)
        </span>
      </div>

      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-3xl font-extrabold">{formatoEuros.format(producto.precio + versionElegida.extra)}</span>
        <span className="text-lg text-gray-500 line-through">{formatoEuros.format(producto.precioAnterior)}</span>
        <span className="rounded-full bg-red-100 px-2 py-0.5 text-sm font-semibold text-red-700">-20 %</span>
      </div>

      <p className="mt-4 leading-relaxed text-gray-700">{producto.descripcion}</p>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">
          Color: <span className="font-normal text-gray-600">{colorElegido.nombre}</span>
        </legend>
        <div className="mt-2 flex gap-3">
          {producto.colores.map((color) => (
            <button
              key={color.id}
              type="button"
              onClick={() => onElegirColor(color)}
              aria-label={color.nombre}
              aria-pressed={color.id === colorElegido.id}
              className={`h-10 w-10 rounded-full ${color.clase} ring-offset-2 transition hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                color.id === colorElegido.id ? 'ring-2 ring-indigo-600' : ''
              }`}
            ></button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">Versión</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {producto.versiones.map((version) => (
            <button
              key={version.id}
              type="button"
              onClick={() => setVersionElegida(version)}
              aria-pressed={version.id === versionElegida.id}
              className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition hover:border-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                version.id === versionElegida.id ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-300 bg-white'
              }`}
            >
              {version.nombre}
              {version.extra > 0 && <span className="block text-gray-500">+{formatoEuros.format(version.extra)}</span>}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center rounded-lg border border-gray-300 bg-white">
          <button
            type="button"
            onClick={() => setUnidades(Math.max(1, unidades - 1))}
            className="px-4 py-3 text-lg transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="Quitar una unidad"
          >
            −
          </button>
          <span className="w-10 text-center font-semibold" aria-live="polite">
            {unidades}
          </span>
          <button
            type="button"
            onClick={() => setUnidades(unidades + 1)}
            className="px-4 py-3 text-lg transition hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            aria-label="Añadir una unidad"
          >
            +
          </button>
        </div>
        <button
          type="button"
          className="flex-1 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white shadow transition duration-200 hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Añadir al carrito · {formatoEuros.format(precioFinal)}
        </button>
      </div>

      <p className="mt-4 text-sm text-emerald-700">Envío gratis · Entrega en 24-48 h</p>
    </section>
  )
}

export default ProductInfo
