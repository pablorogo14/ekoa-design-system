import { Sheet, Button } from './ekoa.js';
import { Screen } from './frame.jsx';

export default {
  title: 'Componentes/Sheet',
  component: Sheet,
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Su contenedor debe ser `position: relative` y tener la altura de la pantalla.' } },
  },
  argTypes: { onClose: { action: 'onClose' } },
  args: { title: 'Filtros', closeLabel: 'Cerrar' },
  render: (args) => (
    <Screen height={420}>
      <Sheet {...args}>
        <p style={{ margin: 0 }}>Elige qué tipo de experiencias quieres ver.</p>
        <div style={{ marginTop: 16 }}><Button block>Aplicar</Button></div>
      </Sheet>
    </Screen>
  ),
};

export const Predeterminada = {};
