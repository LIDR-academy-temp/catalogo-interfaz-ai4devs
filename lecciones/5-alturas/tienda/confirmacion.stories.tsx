import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { PantallaConfirmacion } from './PantallaConfirmacion'

const meta = { title: 'Tienda/Confirmación', component: PantallaConfirmacion } satisfies Meta<typeof PantallaConfirmacion>
export default meta
type Historia = StoryObj<typeof meta>

export const CompraConAsiento: Historia = {
  args: { compra: { asiento: 'A2', tarjeta: '4242424242424242' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Compra realizada: asiento A2')).toBeVisible()
  },
}

export const CompraSinAsiento: Historia = {
  args: { compra: { tarjeta: '4242424242424242' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent('No se ha podido completar la compra.')
  },
}
