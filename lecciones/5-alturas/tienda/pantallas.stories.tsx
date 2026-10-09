// Los estados de cada pantalla, declarados y comprobados uno a uno, cada pieza con sus entradas
// puestas a mano. Es la altura de componente.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { PantallaAsiento } from './PantallaAsiento'
import { PantallaConfirmacion } from './PantallaConfirmacion'
import { PantallaPago } from './PantallaPago'

const asiento = { title: 'Tienda/Asiento', component: PantallaAsiento } satisfies Meta<typeof PantallaAsiento>
export default asiento

export const AsientoOcupadoNoSeElige: StoryObj<typeof asiento> = {
  args: { ocupados: ['A3'], onSiguiente: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'A3' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Siguiente' })).toBeDisabled()
  },
}

export const AsientoElegidoSePuedeContinuar: StoryObj<typeof asiento> = {
  args: { ocupados: ['A3'], onSiguiente: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'A2' }))
    await expect(canvas.getByRole('button', { name: 'A2' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(canvas.getByRole('button', { name: 'Siguiente' }))
    await expect(args.onSiguiente).toHaveBeenCalledTimes(1)
  },
}
