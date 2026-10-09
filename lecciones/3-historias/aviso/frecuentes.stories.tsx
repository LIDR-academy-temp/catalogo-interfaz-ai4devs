// Los estados que la aplicación produce a menudo. Cuatro historias, una por tono.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Aviso } from './Aviso'

const meta = { title: 'Aviso/frecuentes', component: Aviso } satisfies Meta<typeof Aviso>
export default meta
type Historia = StoryObj<typeof meta>

export const Informacion: Historia = { args: { tono: 'informacion', mensaje: 'Factura enviada.' } }
export const Exito: Historia = { args: { tono: 'exito', mensaje: 'Pago recibido.' } }
export const Advertencia: Historia = { args: { tono: 'advertencia', mensaje: 'Quedan 2 facturas.' } }
export const ErrorCorto: Historia = { args: { tono: 'error', mensaje: 'No se pudo cobrar.' } }
