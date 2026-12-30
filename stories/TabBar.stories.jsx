import { uso } from './docs/uso.js';
import { useState } from 'react';
import { TabBar } from './ekoa.js';
import { Screen } from './frame.jsx';

const items = [
  { id: 'discover', label: 'Descubrir', icon: 'compass' },
  { id: 'search', label: 'Buscar', icon: 'search' },
  { id: 'profile', label: 'Perfil', icon: 'person' },
];

export default {
  title: 'Componentes/TabBar',
  component: TabBar,
  parameters: { layout: 'padded', docs: { description: { component: uso('TabBar') } } },
  args: { items, value: 'discover' },
  render: (args) => {
    const [value, setValue] = useState(args.value);
    return (
      <Screen height={160}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
          <TabBar {...args} value={value} onChange={setValue} />
        </div>
      </Screen>
    );
  },
};

export const TresPestañas = {};
export const CuatroPestañas = {
  args: { items: [...items, { id: 'trips', label: 'Viajes', icon: 'pin' }] },
};
