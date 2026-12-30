import { Switch } from './ekoa.js';

export default {
  title: 'Componentes/Switch',
  component: Switch,
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onChange: { action: 'onChange' },
  },
  args: { 'aria-label': 'Notificaciones', defaultChecked: false },
};

export const Apagado = {};
export const Encendido = { args: { defaultChecked: true } };
export const Deshabilitado = { args: { disabled: true } };
export const DeshabilitadoEncendido = { args: { disabled: true, defaultChecked: true } };
