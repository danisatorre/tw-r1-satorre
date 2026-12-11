export const producto = {
  nombre: 'Auriculares SonoMax Pro',
  marca: 'SonoMax',
  precio: 199.99,
  precioAnterior: 249.99,
  valoracion: 4.5,
  numOpiniones: 328,
  descripcion:
    'Auriculares inalámbricos con cancelación activa de ruido, 40 horas de batería y sonido de alta resolución. Diadema acolchada y almohadillas de espuma viscoelástica para usarlos durante horas sin molestias.',
  colores: [
    { id: 'negro', nombre: 'Negro', clase: 'bg-gray-900', imagen: '/img/auriculares1.svg' },
    { id: 'azul', nombre: 'Azul', clase: 'bg-blue-700', imagen: '/img/auriculares2.svg' },
    { id: 'verde', nombre: 'Verde', clase: 'bg-emerald-600', imagen: '/img/auriculares3.svg' },
    { id: 'naranja', nombre: 'Naranja', clase: 'bg-orange-600', imagen: '/img/auriculares4.svg' },
  ],
  versiones: [
    { id: 'estandar', nombre: 'Estándar', extra: 0 },
    { id: 'estuche', nombre: 'Con estuche rígido', extra: 20 },
  ],
}

export const especificaciones = [
  { nombre: 'Tipo', valor: 'Supraaurales cerrados' },
  { nombre: 'Conectividad', valor: 'Bluetooth 5.3 y jack 3,5 mm' },
  { nombre: 'Batería', valor: 'Hasta 40 h (30 h con ANC)' },
  { nombre: 'Carga rápida', valor: '10 min = 5 h de uso' },
  { nombre: 'Drivers', valor: '40 mm, respuesta 4 Hz - 40 kHz' },
  { nombre: 'Micrófonos', valor: '6 micrófonos con reducción de viento' },
  { nombre: 'Peso', valor: '250 g' },
  { nombre: 'Garantía', valor: '3 años' },
]

export const opiniones = [
  { id: 1, autor: 'Lucía G.', estrellas: 5, fecha: '12/10/2026', texto: 'La cancelación de ruido es increíble. Los uso en el tren todos los días y no me entero de nada.' },
  { id: 2, autor: 'Marcos P.', estrellas: 4, fecha: '28/09/2026', texto: 'Muy cómodos y la batería dura muchísimo. Le quito una estrella porque la app es un poco lenta.' },
  { id: 3, autor: 'Sara M.', estrellas: 5, fecha: '03/09/2026', texto: 'Calidad de sonido de sobra para el precio. El color verde es todavía más bonito en persona.' },
]
