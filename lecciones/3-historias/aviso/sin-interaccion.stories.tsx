// La historia del aviso de error SIN función de interacción, contra el componente cuyo botón
// no está conectado. Afirma cómo se ve; sobre si funciona, nada.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Aviso } from './AvisoRoto'

const meta = { title: 'Aviso/sin interacción', component: Aviso } satisfies Meta<typeof Aviso>
export default meta
type Historia = StoryObj<typeof meta>

export const ErrorReintentar: Historia = {
  args: { tono: 'error', mensaje: 'No se pudo cobrar.', onReintentar: fn() },
}
