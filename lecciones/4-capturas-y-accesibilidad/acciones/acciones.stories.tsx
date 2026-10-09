import type { Meta, StoryObj } from '@storybook/react-vite'
import { AccionesCuidadas, AccionesDescuidadas, AccionesOrdenInvertido } from './Acciones'

const meta = { title: 'Acciones' } satisfies Meta
export default meta

export const Descuidadas: StoryObj = { render: () => <AccionesDescuidadas /> }
export const Cuidadas: StoryObj = { render: () => <AccionesCuidadas /> }
export const OrdenInvertido: StoryObj = { render: () => <AccionesOrdenInvertido /> }
