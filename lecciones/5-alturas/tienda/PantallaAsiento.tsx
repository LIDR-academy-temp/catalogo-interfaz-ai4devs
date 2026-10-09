import { useState } from 'react'

const asientos = ['A1', 'A2', 'A3', 'A4']

type Props = { ocupados: string[]; onSiguiente: (asiento: string) => void }

export function PantallaAsiento({ ocupados, onSiguiente }: Props) {
  const [elegido, setElegido] = useState<string>()
  return (
    <section>
      <h1>Elige tu asiento</h1>
      <div style={{ display: 'flex', gap: 8 }}>
        {asientos.map((a) => (
          <button key={a} disabled={ocupados.includes(a)} aria-pressed={elegido === a} onClick={() => setElegido(a)}>
            {a}
          </button>
        ))}
      </div>
      <button disabled={!elegido} onClick={() => elegido && onSiguiente(elegido)}>
        Siguiente
      </button>
    </section>
  )
}
