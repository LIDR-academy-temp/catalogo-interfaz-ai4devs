import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { PantallaPago } from './PantallaPago'

const meta = { title: 'Tienda/Pago', component: PantallaPago } satisfies Meta<typeof PantallaPago>
export default meta
type Historia = StoryObj<typeof meta>

export const TarjetaCorta: Historia = {
  args: { asiento: 'A2', onPagar: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Tarjeta'), '4242')
    await userEvent.click(canvas.getByRole('button', { name: 'Pagar' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('La tarjeta debe tener 16 dígitos')
    await expect(args.onPagar).not.toHaveBeenCalled()
  },
}

export const TarjetaValida: Historia = {
  args: { asiento: 'A2', onPagar: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.type(canvas.getByLabelText('Tarjeta'), '4242424242424242')
    await userEvent.click(canvas.getByRole('button', { name: 'Pagar' }))
    await expect(args.onPagar).toHaveBeenCalledWith('4242424242424242')
  },
}
