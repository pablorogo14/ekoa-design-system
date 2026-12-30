import { uso } from './docs/uso.js';
import { Badge } from './ekoa.js';

export default {
  parameters: { docs: { description: { component: uso('Badge') } } },
  title: 'Componentes/Badge',
  component: Badge,
  argTypes: {
    tone: { control: 'inline-radio', options: ['nature', 'food', 'community', 'neutral'] },
    children: { control: 'text' },
  },
  args: { children: 'Naturaleza', tone: 'nature' },
};

export const Naturaleza = {};
export const Comida = { args: { tone: 'food', children: 'Comida' } };
export const Comunidad = { args: { tone: 'community', children: 'Comunidad' } };
export const Neutro = { args: { tone: 'neutral', children: 'Nuevo' } };
