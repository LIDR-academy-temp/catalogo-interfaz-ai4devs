// El mismo componente con un fallo de comportamiento: el botón «Reintentar» no está conectado.
import { Aviso as AvisoBueno, type Tono } from './Aviso'

type Props = { tono: Tono; mensaje: string; onReintentar?: () => void }

export function Aviso({ tono, mensaje }: Props) {
  // Se descarta onReintentar: el botón se ve, pero al pulsarlo no ocurre nada.
  return <AvisoBueno tono={tono} mensaje={mensaje} />
}
