import { uso } from './docs/uso.js';
import { SegmentedControl } from './ekoa.js';
import { Column } from './frame.jsx';

export default {
  parameters: { docs: { description: { component: uso('SegmentedControl') } } },
  title: 'Componentes/SegmentedControl',
  component: SegmentedControl,
  decorators: [Column],
  args: {
    options: [{ value: 'map', label: 'Mapa' }, { value: 'list', label: 'Lista' }],
    defaultValue: 'map',
  },
  argTypes: { onChange: { action: 'onChange' } },
};

export const DosOpciones = {};
export const TresOpciones = {
  args: {
    options: [{ value: 'day', label: 'Día' }, { value: 'week', label: 'Semana' }, { value: 'month', label: 'Mes' }],
    defaultValue: 'week',
  },
};
