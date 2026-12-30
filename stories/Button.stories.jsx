import { uso } from './docs/uso.js';
import { Button } from './ekoa.js';
import { Column } from './frame.jsx';

export default {
  parameters: { docs: { description: { component: uso('Button') } } },
  title: 'Componentes/Button',
  component: Button,
  decorators: [Column],
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'destructive', 'text'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    block: { control: 'boolean' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    icon: { control: 'select', options: [undefined, 'compass', 'search', 'pin', 'person', 'trash', 'pencil'] },
    children: { control: 'text' },
  },
  args: { children: 'Reservar', variant: 'primary', size: 'md', block: true },
};

export const Primario = {};
export const Secundario = { args: { variant: 'secondary' } };
export const Destructivo = { args: { variant: 'destructive', children: 'Eliminar viaje', icon: 'trash' } };
export const Texto = { args: { variant: 'text', block: false, children: 'Saltar' } };
export const Pequeño = { args: { size: 'sm', block: false } };
export const Cargando = { args: { loading: true } };
export const Deshabilitado = { args: { disabled: true } };
export const ConIcono = { args: { icon: 'search', children: 'Buscar' } };
