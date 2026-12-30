import { uso } from './docs/uso.js';
import { Icon } from './ekoa.js';

export default {
  parameters: { docs: { description: { component: uso('Icon') } } },
  title: 'Componentes/Icon',
  component: Icon,
  argTypes: {
    name: { control: 'select', options: ['compass', 'search', 'pin', 'person', 'chevronLeft', 'chevronRight', 'more', 'up', 'trash', 'pencil'] },
    size: { control: { type: 'number', min: 12, max: 48 } },
    filled: { control: 'boolean' },
    title: { control: 'text' },
  },
  args: { name: 'compass', size: 24, filled: false },
};

export const Predeterminado = {};
export const Relleno = { args: { filled: true } };
export const ConTitulo = { args: { name: 'search', title: 'Buscar' } };
