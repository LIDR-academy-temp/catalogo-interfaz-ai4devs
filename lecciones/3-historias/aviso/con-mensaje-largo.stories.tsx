// El estado que casi nadie ve: el error de la pasarela de pago, con un mensaje largo.
// Es una historia más, con otro argumento. Su función de interacción comprueba que el botón
// sigue dentro de la caja del aviso.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Aviso } from './Aviso'

const meta = { title: 'Aviso/con mensaje largo', component: Aviso } satisfies Meta<typeof Aviso>
export default meta
type Historia = StoryObj<typeof meta>

export const ErrorMensajeLargo: Historia = {
  args: {
    tono: 'error',
    mensaje: 'La pasarela de pago ha rechazado la operación: tiempo de espera agotado (código 504).',
  },
  play: async ({ canvas }) => {
    const caja = canvas.getByTestId('aviso').getBoundingClientRect()
    const boton = canvas.getByRole('button', { name: 'Reintentar' }).getBoundingClientRect()
    await expect(boton.right).toBeLessThanOrEqual(caja.right)
  },
}
