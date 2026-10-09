// El recorrido de compra, tras una limpieza que quitó el guardado del asiento.
// El recorrido de compra de una tienda de entradas: elegir asiento, poner los datos de pago y
// confirmar. Cada pantalla es un componente y el estado de la compra vive en la aplicación.
import { useState } from 'react'
import { PantallaAsiento } from './PantallaAsiento'
import { PantallaConfirmacion } from './PantallaConfirmacion'
import { PantallaPago } from './PantallaPago'

export type Compra = { asiento?: string; tarjeta?: string }

export function App() {
  const [pantalla, setPantalla] = useState<'asiento' | 'pago' | 'confirmacion'>('asiento')
  const [compra, setCompra] = useState<Compra>({})
  return (
    <main style={{ fontFamily: 'sans-serif', padding: 16 }}>
      {pantalla === 'asiento' && (
        <PantallaAsiento
          ocupados={['A3']}
          onSiguiente={() => {
            setPantalla('pago')
          }}
        />
      )}
      {pantalla === 'pago' && (
        <PantallaPago
          asiento={compra.asiento}
          onPagar={(tarjeta) => {
            setCompra((c) => ({ ...c, tarjeta }))
            setPantalla('confirmacion')
          }}
        />
      )}
      {pantalla === 'confirmacion' && <PantallaConfirmacion compra={compra} />}
    </main>
  )
}
