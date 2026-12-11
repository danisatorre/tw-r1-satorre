import { useState } from 'react'
import Header from './components/Header'
import Gallery from './components/Gallery'
import { producto } from './data/producto'

function App() {
  const [imagenSeleccionada, setImagenSeleccionada] = useState(producto.colores[0].imagen)

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <Gallery
            imagenes={producto.colores}
            imagenSeleccionada={imagenSeleccionada}
            onSeleccionar={setImagenSeleccionada}
            nombre={producto.nombre}
          />
        </div>
      </main>
    </div>
  )
}

export default App