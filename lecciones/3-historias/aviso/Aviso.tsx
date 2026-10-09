// Un componente de aviso con cuatro tonos. El de error lleva además un botón «Reintentar».
import type { CSSProperties } from 'react'

export type Tono = 'informacion' | 'exito' | 'advertencia' | 'error'

const fondo: Record<Tono, string> = {
  informacion: '#DBEAFE',
  exito: '#DCFCE7',
  advertencia: '#FEF9C3',
  error: '#FEE2E2',
}

const caja: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  width: 320,
  padding: 8,
  border: '1px solid #94A3B8',
  boxSizing: 'border-box',
  fontFamily: 'sans-serif',
  fontSize: 14,
}

type Props = { tono: Tono; mensaje: string; onReintentar?: () => void }

export function Aviso({ tono, mensaje, onReintentar }: Props) {
  return (
    <div role="alert" data-testid="aviso" style={{ ...caja, background: fondo[tono] }}>
      {/* El mensaje no se parte en varias líneas: así el texto largo empuja al botón. */}
      <span style={{ whiteSpace: 'nowrap' }}>{mensaje}</span>
      {tono === 'error' && <button onClick={onReintentar}>Reintentar</button>}
    </div>
  )
}
