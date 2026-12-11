import { useState } from 'react'
import Header from './components/Header'
import Gallery from './components/Gallery'
import ProductInfo from './components/ProductInfo'
import Specs from './components/Specs'
import Reviews from './components/Reviews'
import Footer from './components/Footer'
import { producto, especificaciones, opiniones } from './data/producto'

function App() {
  const [colorElegido, setColorElegido] = useState(producto.colores[0])
  const [imagenSeleccionada, setImagenSeleccionada] = useState(producto.colores[0].imagen)

  const elegirColor = (color) => {
    setColorElegido(color)
    setImagenSeleccionada(color.imagen)
  }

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
          <ProductInfo producto={producto} colorElegido={colorElegido} onElegirColor={elegirColor} />
        </div>
        <Specs especificaciones={especificaciones} />
        <Reviews opiniones={opiniones} />
      </main>
      <Footer />
    </div>
  )
}

export default App