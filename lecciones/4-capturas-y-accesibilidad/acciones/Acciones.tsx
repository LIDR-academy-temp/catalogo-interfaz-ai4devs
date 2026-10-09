// Tres versiones de la fila de acciones de una tarjeta. La primera tiene fallos de accesibilidad
// que se pueden comprobar sin criterio; la segunda los arregla; la tercera tiene un fallo que
// ninguna herramienta automática ve: el orden en que el teclado recorre los botones.
import type { CSSProperties } from 'react'

const fila: CSSProperties = { display: 'flex', gap: 8, padding: 8, fontFamily: 'sans-serif', fontSize: 14, background: '#FFFFFF' }
const icono = (
  <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden="true">
    <path d="M3 3l10 10M13 3L3 13" stroke="#0F172A" strokeWidth="2" />
  </svg>
)

export function AccionesDescuidadas() {
  return (
    <div style={fila}>
      <button>{icono}</button>
      <span style={{ color: '#9CA3AF' }}>Última revisión: hace 3 días</span>
    </div>
  )
}

export function AccionesCuidadas() {
  return (
    <div style={fila}>
      <button aria-label="Quitar vehículo">{icono}</button>
      <span style={{ color: '#4B5563' }}>Última revisión: hace 3 días</span>
    </div>
  )
}

export function AccionesOrdenInvertido() {
  // En pantalla se ve «Editar» a la izquierda y «Eliminar» a la derecha. En el código es al revés.
  return (
    <div style={{ ...fila, flexDirection: 'row-reverse', justifyContent: 'flex-end' }}>
      <button>Eliminar</button>
      <button>Editar</button>
    </div>
  )
}
