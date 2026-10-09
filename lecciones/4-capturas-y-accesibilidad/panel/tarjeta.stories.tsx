// Los dos estados de la tarjeta. Las funciones de interacción comprueban el comportamiento:
// que la matrícula se muestra y que el icono de aviso solo aparece en mantenimiento.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { TarjetaVehiculo } from './TarjetaVehiculo'

const meta = { title: 'Panel/Tarjeta', component: TarjetaVehiculo } satisfies Meta<typeof TarjetaVehiculo>
export default meta
type Historia = StoryObj<typeof meta>

export const Operativo: Historia = {
  args: { matricula: '7421-KLM' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('7421-KLM')).toBeVisible()
    await expect(canvas.queryByRole('img', { name: 'En mantenimiento' })).toBeNull()
  },
}

export const EnMantenimiento: Historia = {
  args: { matricula: '7421-KLM', enMantenimiento: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('7421-KLM')).toBeVisible()
    await expect(canvas.getByRole('img', { name: 'En mantenimiento' })).toBeVisible()
  },
}
