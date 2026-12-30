import { uso } from './docs/uso.js';
import { TextField } from './ekoa.js';
import { Column } from './frame.jsx';

export default {
  parameters: { docs: { description: { component: uso('TextField') } } },
  title: 'Componentes/TextField',
  component: TextField,
  decorators: [Column],
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: { label: 'Destino', placeholder: 'Ciudad o región' },
};

export const Predeterminado = {};
export const ConAyuda = { args: { hint: 'Puedes escribir un país o una ciudad.' } };
export const ConError = { args: { error: 'Escribe un destino para continuar.' } };
export const Deshabilitado = { args: { disabled: true, defaultValue: 'A Coruña' } };
