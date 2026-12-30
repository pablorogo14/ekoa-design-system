import { uso } from './docs/uso.js';
import { GroupedList, ListRow } from './ekoa.js';
import { Column } from './frame.jsx';

export default {
  parameters: { docs: { description: { component: uso('GroupedList') } } },
  title: 'Componentes/GroupedList',
  component: GroupedList,
  decorators: [Column],
  args: { header: 'Cuenta', footer: 'Estos datos solo los ves tú.' },
  render: (args) => (
    <GroupedList {...args}>
      <ListRow title="Perfil" icon="person" chevron />
      <ListRow title="Descubrir" icon="compass" chevron />
      <ListRow title="Lugares guardados" icon="pin" chevron />
    </GroupedList>
  ),
};

export const ConCabeceraYPie = {};
export const SinCabecera = { args: { header: undefined, footer: undefined } };
