import { uso } from './docs/uso.js';
import { Chip } from './ekoa.js';

export default {
  parameters: { docs: { description: { component: uso('Chip') } } },
  title: 'Componentes/Chip',
  component: Chip,
  argTypes: {
    selected: { control: 'boolean' },
    tone: { control: 'inline-radio', options: ['default', 'tinted'] },
    children: { control: 'text' },
  },
  args: { children: 'Naturaleza', selected: false, tone: 'default' },
};

export const Predeterminado = {};
export const Seleccionado = { args: { selected: true } };
export const Tintado = { args: { tone: 'tinted' } };
export const AreaTactil = {
  name: 'Etiqueta corta (ancho táctil 44)',
  args: { children: 'Sí' },
  parameters: { docs: { description: { story: 'Un chip con etiqueta corta mantiene un ancho mínimo de 44 pt (`--tap-min`).' } } },
};
