// Tarjeta de un vehículo del panel de flota. En mantenimiento lleva un icono de aviso.
import './espacio.css'

type Props = { matricula: string; enMantenimiento?: boolean }

export function TarjetaVehiculo({ matricula, enMantenimiento = false }: Props) {
  return (
    <div
      style={{
        position: 'relative',
        width: 200,
        padding: 'var(--espacio-base)',
        border: '1px solid #94A3B8',
        boxSizing: 'border-box',
        fontFamily: 'sans-serif',
        fontSize: 16,
        background: '#FFFFFF',
        color: '#0F172A',
      }}
    >
      {enMantenimiento && (
        <svg
          role="img"
          aria-label="En mantenimiento"
          viewBox="0 0 20 20"
          width={20}
          height={20}
          style={{ position: 'absolute', left: 'var(--espacio-base)', top: 'var(--espacio-base)' }}
        >
          <polygon points="10,1 19,18 1,18" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
          <rect x="9" y="7" width="2" height="6" fill="#92400E" />
        </svg>
      )}
      <div style={{ marginLeft: 'calc(var(--espacio-base) * 3)', letterSpacing: 2 }}>
        <strong>{matricula}</strong>
      </div>
      <div style={{ marginTop: 'var(--espacio-base)', color: '#475569', fontSize: 13 }}>
        {enMantenimiento ? 'En el taller' : 'En ruta'}
      </div>
    </div>
  )
}
