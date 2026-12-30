import { uso } from './docs/uso.js';
import { NavigationBar, Button } from './ekoa.js';
import { Screen } from './frame.jsx';

export default {
  title: 'Componentes/NavigationBar',
  component: NavigationBar,
  parameters: { layout: 'padded', docs: { description: { component: uso('NavigationBar') } } },
  argTypes: { onBack: { action: 'onBack' } },
  args: { title: 'Descubrir', large: false, back: false },
  render: (args) => <Screen height={180}><NavigationBar {...args} /></Screen>,
};

export const Estandar = {};
export const TituloGrande = { args: { large: true } };
export const ConVolver = { args: { back: true, title: 'Detalle' } };
export const ConAccion = { args: { back: true, title: 'Viaje', trailing: <Button variant="text" size="sm">Editar</Button> } };
