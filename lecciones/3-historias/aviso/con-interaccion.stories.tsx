// La misma historia CON función de interacción, contra el mismo componente con el botón sin
// conectar: pulsa «Reintentar» y comprueba que el aviso lo comunica.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { Aviso } from './AvisoRoto'

const meta = { title: 'Aviso/con interacción', component: Aviso } satisfies Meta<typeof Aviso>
export default meta
type Historia = StoryObj<typeof meta>

export const ErrorReintentar: Historia = {
  args: { tono: 'error', mensaje: 'No se pudo cobrar.', onReintentar: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Reintentar' }))
    await expect(args.onReintentar).toHaveBeenCalledTimes(1)
  },
}
