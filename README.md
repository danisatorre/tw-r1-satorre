# TW-R1 · Ficha de producto tecnológico

Ficha de producto de unos auriculares (SonoMax Pro) al estilo de una tienda online, maquetada solo con clases de utilidad de Tailwind.

Ejercicio de nivel fácil de Diseño de Interfaces Web hecho con **React** y **Tailwind CSS 4**.

## Instalación y ejecución

Requisitos: Node.js LTS y npm.

```bash
npm install
npm run dev
```

Abre http://localhost:5173 en el navegador.

Para generar la versión de producción: `npm run build`.

## Estructura de componentes

```
src/
├── main.jsx
├── index.css            (solo @import "tailwindcss";)
├── App.jsx              (estado de imagen y color seleccionados)
├── data/producto.js     (producto, especificaciones y opiniones)
└── components/
    ├── Header.jsx       (logo y menú hamburguesa)
    ├── Gallery.jsx      (imagen principal y miniaturas)
    ├── ProductInfo.jsx  (precio, valoración, color, versión y unidades)
    ├── Stars.jsx        (estrellas de valoración reutilizables)
    ├── Specs.jsx        (tabla de especificaciones)
    ├── Reviews.jsx      (3 opiniones en tarjetas)
    └── Footer.jsx
```

| Componente | Recibe | Qué hace |
|---|---|---|
| `Header` | — | useState para abrir y cerrar el menú hamburguesa en móvil (md:hidden / hidden md:block). |
| `Gallery` | imagenes, imagenSeleccionada, onSeleccionar | Al pulsar una miniatura llama a onSeleccionar y cambia la imagen principal. |
| `ProductInfo` | producto, colorElegido, onElegirColor | Selector de color y de versión con botones, y contador de unidades. |
| `Stars` | valor | Dibuja 5 estrellas en SVG. |
| `Specs` | especificaciones | Tabla con filas alternas (odd:bg-gray-50). |
| `Reviews` | opiniones | Rejilla sm:grid-cols-2 lg:grid-cols-3. |

## Requisitos cubiertos

- Cabecera con logo y menú hamburguesa en móvil.
- Galería con miniaturas que cambian la imagen principal.
- Nombre, precio, valoración con estrellas y descripción.
- Selector de color y de versión con botones.
- Tabla de especificaciones técnicas.
- 3 opiniones en tarjetas.
- useState para la imagen seleccionada y la opción elegida.
- Responsive con sm:, md: y lg: usando flex y grid.
- Estados hover: y focus: en los elementos interactivos, sin archivos CSS propios.
- Ampliaciones: contador de unidades con + y −, y transiciones con transition y duration-*.

## Recursos

- Documentación oficial de Tailwind (tailwindcss.com/docs) y de React (react.dev).
- Las imágenes son ilustraciones SVG propias guardadas en `public/img`.

## Origen del código

- El código de este proyecto lo he hecho yo con ayuda de IA y de la documentación oficial de tailwind
- La IA la he usado también para que me genere los svg que uso de imagenes en la web