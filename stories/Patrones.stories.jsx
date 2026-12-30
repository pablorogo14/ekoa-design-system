import React, { useState } from 'react';
import { Button, Chip, Badge, SegmentedControl, Switch, TextField, GroupedList, ListRow, NavigationBar, TabBar, Sheet } from './ekoa.js';
import { Screen } from './frame.jsx';

export default {
  title: 'Patrones/Pantallas',
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Combinaciones de componentes que resuelven problemas habituales de EKOA. Cada patrón está hecho solo con componentes y tokens del sistema.' } },
  },
};

const TABS = [
  { id: 'discover', label: 'Descubrir', icon: 'compass' },
  { id: 'search', label: 'Buscar', icon: 'search' },
  { id: 'profile', label: 'Perfil', icon: 'person' },
];

const Body = ({ children }) => <div style={{ padding: '0 var(--space-16)' }}>{children}</div>;
const BottomBar = ({ value }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}><TabBar items={TABS} value={value} onChange={() => {}} /></div>
);

/* ---------- Ajustes ---------- */
const Ajustes = () => {
  const [notif, setNotif] = useState(true);
  const [offline, setOffline] = useState(false);
  return (
    <Screen height={640}>
      <NavigationBar title="Perfil" large />
      <Body>
        <GroupedList header="Cuenta">
          <ListRow title="Datos personales" icon="person" onClick={() => {}} />
          <ListRow title="Lugares guardados" icon="pin" onClick={() => {}} />
        </GroupedList>
        <GroupedList header="Preferencias" footer="Te avisamos solo de tus viajes.">
          <ListRow title="Notificaciones" trailing={<Switch aria-label="Notificaciones" checked={notif} onChange={setNotif} />} />
          <ListRow title="Mapas sin conexión" trailing={<Switch aria-label="Mapas sin conexión" checked={offline} onChange={setOffline} />} />
          <ListRow title="Idioma" subtitle="Español" onClick={() => {}} />
        </GroupedList>
      </Body>
      <BottomBar value="profile" />
    </Screen>
  );
};
export const Ajustes_ = {
  name: 'Ajustes',
  render: () => <Ajustes />,
  parameters: { docs: { description: { story: '**Cuándo:** pantalla raíz con opciones agrupadas.\n\n- Título grande y `GroupedList` por tema.\n- Ajuste que se aplica al momento → `Switch` en la fila.\n- Fila que abre otra pantalla → `onClick` (muestra chevron).\n- El pie del grupo aclara, no repite el título.' } } },
};

/* ---------- Formulario ---------- */
const Formulario = ({ conError }) => {
  const [dest, setDest] = useState(conError ? '' : 'Sierra de Cazorla');
  return (
    <Screen height={460}>
      <NavigationBar title="Nuevo viaje" back="Viajes" onBack={() => {}} />
      <Body>
        <div style={{ display: 'grid', gap: 'var(--space-16)', paddingTop: 'var(--space-16)' }}>
          <TextField label="Destino" placeholder="Ciudad o región" value={dest} onChange={(e) => setDest(e.target.value)}
            hint={conError ? undefined : 'Puedes escribir un país o una ciudad.'}
            error={conError && !dest ? 'Escribe un destino para generar el viaje.' : undefined} />
          <TextField label="Días" inputMode="numeric" defaultValue="3" hint="Entre 1 y 14 días." />
          <Button block disabled={!dest}>Generar viaje</Button>
        </div>
      </Body>
    </Screen>
  );
};
export const FormularioNormal = {
  name: 'Formulario',
  render: () => <Formulario />,
  parameters: { docs: { description: { story: '**Cuándo:** pedir datos cortos para una acción.\n\n- Etiqueta siempre visible; `hint` para cómo rellenarlo.\n- Un solo botón principal, con el verbo de la acción.\n- El volver lleva texto («Viajes»), para que tenga nombre.' } } },
};
export const FormularioConError = {
  name: 'Formulario con error',
  render: () => <Formulario conError />,
  parameters: { docs: { description: { story: '**Cuándo:** el dato falta o no es válido.\n\n- El error dice qué pasó y qué hacer, y sustituye al `hint`.\n- El botón queda deshabilitado hasta que se corrige.\n- El error no se comunica solo con color: lleva texto.' } } },
};

/* ---------- Confirmación destructiva ---------- */
const Confirmacion = () => {
  const [open, setOpen] = useState(true);
  return (
    <Screen height={420}>
      <NavigationBar title="Cazorla · 3 días" back="Viajes" onBack={() => {}} trailing={<Button variant="text" size="sm" onClick={() => setOpen(true)}>Eliminar</Button>} />
      <Body><p style={{ font: 'var(--text-body)' }}>Itinerario del viaje.</p></Body>
      {open && (
        <Sheet title="¿Eliminar el viaje?" closeLabel="Cancelar" onClose={() => setOpen(false)}>
          <p style={{ margin: '0 0 var(--space-16)', font: 'var(--text-body)' }}>Se borrarán los 3 días y los lugares guardados. No se puede deshacer.</p>
          <div style={{ display: 'grid', gap: 'var(--space-8)' }}>
            <Button variant="destructive" block onClick={() => setOpen(false)}>Eliminar viaje</Button>
            <Button variant="secondary" block onClick={() => setOpen(false)}>Conservar viaje</Button>
          </div>
        </Sheet>
      )}
    </Screen>
  );
};
export const ConfirmacionDestructiva = {
  name: 'Confirmación destructiva',
  render: () => <Confirmacion />,
  parameters: { docs: { description: { story: '**Cuándo:** una acción que no se puede deshacer.\n\n- `Sheet` corta con el título como pregunta y la consecuencia en el texto.\n- El botón destructivo nombra lo que se borra («Eliminar viaje»); la salida segura es la alternativa visible.\n- «Cancelar» en el cierre de la hoja.' } } },
};

/* ---------- Filtros ---------- */
const Filtros = () => {
  const [cat, setCat] = useState(['nature']);
  const [open, setOpen] = useState(true);
  const toggle = (id) => setCat((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  return (
    <Screen height={520}>
      <NavigationBar title="Descubrir" large trailing={<Button variant="text" size="sm" onClick={() => setOpen(true)}>Filtros</Button>} />
      <Body><div style={{ display: 'flex', gap: 'var(--space-8)' }}><Badge tone="nature">Naturaleza</Badge><Badge tone="food">Gastronomía</Badge></div></Body>
      <BottomBar value="discover" />
      {open && (
        <Sheet title="Filtros" closeLabel="Cerrar" onClose={() => setOpen(false)}>
          <div style={{ display: 'grid', gap: 'var(--space-16)' }}>
            <SegmentedControl aria-label="Vista" options={[{ value: 'map', label: 'Mapa' }, { value: 'list', label: 'Lista' }]} defaultValue="map" />
            <div style={{ display: 'flex', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
              {[['nature', 'Naturaleza'], ['food', 'Gastronomía'], ['community', 'Comunidad local']].map(([id, l]) => (
                <Chip key={id} selected={cat.includes(id)} onClick={() => toggle(id)}>{l}</Chip>
              ))}
            </div>
            <Button block onClick={() => setOpen(false)}>Ver resultados</Button>
          </div>
        </Sheet>
      )}
    </Screen>
  );
};
export const FiltrosDeLista = {
  name: 'Filtros',
  render: () => <Filtros />,
  parameters: { docs: { description: { story: '**Cuándo:** acotar una lista o un mapa.\n\n- `SegmentedControl` para cambiar de vista; `Chip` con `selected` para las categorías (se pueden combinar).\n- Un botón principal que aplica y cierra.\n- Las categorías son solo Naturaleza, Gastronomía y Comunidad local.' } } },
};
