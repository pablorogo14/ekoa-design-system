import { uso } from './docs/uso.js';
import { GroupedList, ListRow, Switch } from './ekoa.js';
import { Column } from './frame.jsx';

export default {
  parameters: { docs: { description: { component: uso('ListRow') } } },
  title: 'Componentes/ListRow',
  component: ListRow,
  decorators: [Column],
  argTypes: { onClick: { action: 'onClick' } },
  args: { title: 'Idioma', subtitle: 'Español', icon: 'person', chevron: true },
  render: (args) => <GroupedList><ListRow {...args} /></GroupedList>,
};

export const Predeterminada = {};
export const SinSubtitulo = { args: { subtitle: undefined } };
export const ConControl = {
  args: { title: 'Notificaciones', subtitle: undefined, chevron: false, trailing: <Switch aria-label="Notificaciones" defaultChecked /> },
};
