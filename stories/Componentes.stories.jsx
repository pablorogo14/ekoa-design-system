import React from 'react';
import { Icon, Button, Chip, Badge, SegmentedControl, Switch, TextField, GroupedList, ListRow, NavigationBar, TabBar, Sheet } from './ekoa.js';
import { Column, Screen } from './frame.jsx';

const ICONS = ['compass', 'search', 'pin', 'person', 'chevronLeft', 'chevronRight', 'more', 'up', 'trash', 'pencil'];

export default {
  title: 'Componentes/Visión general',
  parameters: { layout: 'padded', docs: { description: { component: 'Los 12 componentes del sistema. Cada uno tiene su propia historia con controles.' } } },
};

export const Todos = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 420 }}>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {ICONS.map((n) => <Icon key={n} name={n} size={24} />)}
      </div>
      <Button block>Reservar</Button>
      <div style={{ display: 'flex', gap: 8 }}><Chip>Naturaleza</Chip><Chip selected>Comida</Chip></div>
      <div style={{ display: 'flex', gap: 8 }}><Badge tone="nature">Naturaleza</Badge><Badge tone="food">Comida</Badge><Badge tone="community">Comunidad</Badge></div>
      <SegmentedControl options={[{ value: 'a', label: 'Mapa' }, { value: 'b', label: 'Lista' }]} defaultValue="a" />
      <Switch defaultChecked aria-label="Notificaciones" />
      <TextField label="Destino" hint="Ciudad o región" />
    </div>
  ),
};
