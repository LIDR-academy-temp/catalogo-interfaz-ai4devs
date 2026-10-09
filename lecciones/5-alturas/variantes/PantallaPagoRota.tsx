import { useState } from 'react'

type Props = { asiento?: string; onPagar: (tarjeta: string) => void }

// El mismo formulario tras «simplificar» la validación: acepta cualquier número de dígitos.
export function PantallaPago({ asiento, onPagar }: Props) {
  const [tarjeta, setTarjeta] = useState('')
  const [error, setError] = useState('')
  return (
    <section>
      <h1>Datos de pago</h1>
      <p>Asiento: {asiento ?? '(sin asiento)'}</p>
      <label>
        Tarjeta <input value={tarjeta} onChange={(e) => setTarjeta(e.target.value)} />
      </label>
      {error && <p role="alert">{error}</p>}
      <button
        onClick={() => {
          if (!/^\d+$/.test(tarjeta)) return setError('La tarjeta debe tener 16 dígitos')
          setError('')
          onPagar(tarjeta)
        }}
      >
        Pagar
      </button>
    </section>
  )
}
