// Una tarjeta que pinta la hora actual. Es la fuente de ruido clásica de una captura.
export function Reloj() {
  const ahora = new Date().toLocaleTimeString('es-ES', { hour12: false })
  return (
    <div style={{ width: 200, padding: 8, border: '1px solid #94A3B8', fontFamily: 'sans-serif', background: '#FFF', color: '#0F172A' }}>
      Última lectura: <strong>{ahora}</strong>
    </div>
  )
}
