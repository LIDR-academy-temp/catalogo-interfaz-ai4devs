import type { Compra } from './Compra'

// Confirma la compra. Sin asiento no hay compra: el error que se enseña es genérico.
export function PantallaConfirmacion({ compra }: { compra: Compra }) {
  if (!compra.asiento) {
    return <p role="alert">No se ha podido completar la compra.</p>
  }
  return <p>Compra realizada: asiento {compra.asiento}</p>
}
